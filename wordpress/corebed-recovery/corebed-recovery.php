<?php
/**
 * Plugin Name: CoreBed Customer Recovery
 * Description: Email password resets for the CoreBed storefront using WooCommerce customer accounts.
 * Version: 1.0.0
 * Requires PHP: 7.4
 * Requires Plugins: woocommerce
 */
namespace CoreBed\Recovery;

defined( 'ABSPATH' ) || exit;

add_action( 'rest_api_init', function () {
    register_rest_route( 'corebed/v1', '/ready', array(
        'methods'             => 'GET',
        'permission_callback' => '__return_true',
        'callback'            => function () {
            return array( 'ready' => function_exists( 'as_enqueue_async_action' ) && function_exists( 'wp_is_password_reset_allowed_for_user' ) );
        },
    ) );
    foreach ( array( 'forgot', 'reset' ) as $action ) {
        register_rest_route( 'corebed/v1', '/' . $action, array(
            'methods'             => 'POST',
            'permission_callback' => '__return_true',
            'callback'            => __NAMESPACE__ . '\\' . $action,
        ) );
    }
} );

function customer( $user ) {
    return $user && array_values( $user->roles ) === array( 'customer' )
        && ! user_can( $user, 'manage_options' ) && ! is_super_admin( $user->ID )
        && true === wp_is_password_reset_allowed_for_user( $user );
}

function forgot( $request ) {
    $email = $request->get_json_params()['email'] ?? '';
    if ( ! is_string( $email ) || strlen( $email ) > 254 || ! is_email( $email ) ) {
        return new \WP_Error( 'corebed_email', 'Invalid email.', array( 'status' => 400 ) );
    }
    if ( ! function_exists( 'as_enqueue_async_action' ) || ! function_exists( 'wp_is_password_reset_allowed_for_user' ) ) {
        return new \WP_Error( 'corebed_offline', 'Service unavailable.', array( 'status' => 503 ) );
    }
    $user = get_user_by( 'email', $email );
    // Return the same response for throttled, unknown and ineligible accounts.
    if ( customer( $user ) && ! get_transient( 'cb_wait_' . $user->ID ) ) {
        set_transient( 'cb_wait_' . $user->ID, 1, 120 );
        if ( ! as_enqueue_async_action( 'corebed_recovery_mail', array( $user->ID ), 'corebed', true ) ) {
            delete_transient( 'cb_wait_' . $user->ID );
        }
    }
    return array( 'success' => true );
}

add_action( 'corebed_recovery_mail', __NAMESPACE__ . '\\send_link' );
function send_link( $id ) {
    $user = get_user_by( 'id', $id );
    if ( ! customer( $user ) ) {
        return;
    }
    $key = get_password_reset_key( $user );
    if ( is_wp_error( $key ) ) {
        throw new \RuntimeException( 'Unable to create CoreBed recovery link.' );
    }
    // Neither the task queue nor the lookup table stores the bearer key.
    $lookup = 'cb_key_' . hash( 'sha256', $key );
    if ( ! set_transient( $lookup, array( $id, hash( 'sha256', $user->user_email ) ), 1800 ) ) {
        throw new \RuntimeException( 'Unable to save CoreBed recovery link.' );
    }
    $message = "We received a request to reset your CoreBed password.\n\n"
        . "Choose a new password using this link within 30 minutes:\n"
        . "https://www.corebed.com/reset-password#" . $key . "\n\n"
        . "If you didn't request this, ignore this email. Your password will stay the same.\n\nCoreBed";
    if ( ! wp_mail( $user->user_email, 'Reset your CoreBed password', $message,
        array( 'From: CoreBed <contact@corebed.com>', 'Content-Type: text/plain; charset=UTF-8' ) ) ) {
        delete_transient( $lookup );
        delete_transient( 'cb_wait_' . $id );
        throw new \RuntimeException( 'CoreBed recovery email could not be sent.' );
    }
}

function reset( $request ) {
    $data = $request->get_json_params();
    $key = $data['token'] ?? '';
    $password = $data['password'] ?? '';
    $invalid = new \WP_Error( 'corebed_invalid_link', 'Invalid or expired link.', array( 'status' => 410 ) );
    if ( ! is_string( $key ) || ! preg_match( '/^[a-zA-Z0-9]{20}$/D', $key ) ) {
        return $invalid;
    }
    if ( ! is_string( $password ) || trim( $password ) !== $password || strpos( $password, "\0" ) !== false
        || strlen( $password ) > 1024 || ! preg_match( '/^.{12,256}$/usD', $password ) ) {
        return new \WP_Error( 'corebed_password', 'Invalid password.', array( 'status' => 400 ) );
    }
    $lookup = 'cb_key_' . hash( 'sha256', $key );
    $entry = get_transient( $lookup );
    if ( ! $entry ) {
        return $invalid;
    }
    $user = get_user_by( 'id', $entry[0] );
    if ( ! customer( $user ) || hash( 'sha256', $user->user_email ) !== $entry[1] ) {
        return $invalid;
    }
    $verified = check_password_reset_key( $key, $user->user_login );
    if ( is_wp_error( $verified ) || $verified->ID !== $user->ID || ! delete_transient( $lookup ) ) {
        return $invalid;
    }
    reset_password( $verified, $password );
    \WP_Session_Tokens::get_instance( $verified->ID )->destroy_all();
    return array( 'success' => true );
}
