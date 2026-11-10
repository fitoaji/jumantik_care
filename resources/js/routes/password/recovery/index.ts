import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\SupabasePasswordRecoveryController::email
 * @see app/Http/Controllers/SupabasePasswordRecoveryController.php:20
 * @route '/password/recovery/email'
 */
export const email = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: email.url(options),
    method: 'post',
})

email.definition = {
    methods: ["post"],
    url: '/password/recovery/email',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\SupabasePasswordRecoveryController::email
 * @see app/Http/Controllers/SupabasePasswordRecoveryController.php:20
 * @route '/password/recovery/email'
 */
email.url = (options?: RouteQueryOptions) => {
    return email.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\SupabasePasswordRecoveryController::email
 * @see app/Http/Controllers/SupabasePasswordRecoveryController.php:20
 * @route '/password/recovery/email'
 */
email.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: email.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\SupabasePasswordRecoveryController::email
 * @see app/Http/Controllers/SupabasePasswordRecoveryController.php:20
 * @route '/password/recovery/email'
 */
    const emailForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: email.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\SupabasePasswordRecoveryController::email
 * @see app/Http/Controllers/SupabasePasswordRecoveryController.php:20
 * @route '/password/recovery/email'
 */
        emailForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: email.url(options),
            method: 'post',
        })
    
    email.form = emailForm
/**
* @see \App\Http\Controllers\SupabasePasswordRecoveryController::update
 * @see app/Http/Controllers/SupabasePasswordRecoveryController.php:53
 * @route '/password/recovery/update'
 */
export const update = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(options),
    method: 'post',
})

update.definition = {
    methods: ["post"],
    url: '/password/recovery/update',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\SupabasePasswordRecoveryController::update
 * @see app/Http/Controllers/SupabasePasswordRecoveryController.php:53
 * @route '/password/recovery/update'
 */
update.url = (options?: RouteQueryOptions) => {
    return update.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\SupabasePasswordRecoveryController::update
 * @see app/Http/Controllers/SupabasePasswordRecoveryController.php:53
 * @route '/password/recovery/update'
 */
update.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\SupabasePasswordRecoveryController::update
 * @see app/Http/Controllers/SupabasePasswordRecoveryController.php:53
 * @route '/password/recovery/update'
 */
    const updateForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\SupabasePasswordRecoveryController::update
 * @see app/Http/Controllers/SupabasePasswordRecoveryController.php:53
 * @route '/password/recovery/update'
 */
        updateForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(options),
            method: 'post',
        })
    
    update.form = updateForm
const recovery = {
    email: Object.assign(email, email),
update: Object.assign(update, update),
}

export default recovery