import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\SupabasePasswordRecoveryController::show
 * @see app/Http/Controllers/SupabasePasswordRecoveryController.php:12
 * @route '/password/recovery'
 */
export const show = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/password/recovery',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\SupabasePasswordRecoveryController::show
 * @see app/Http/Controllers/SupabasePasswordRecoveryController.php:12
 * @route '/password/recovery'
 */
show.url = (options?: RouteQueryOptions) => {
    return show.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\SupabasePasswordRecoveryController::show
 * @see app/Http/Controllers/SupabasePasswordRecoveryController.php:12
 * @route '/password/recovery'
 */
show.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\SupabasePasswordRecoveryController::show
 * @see app/Http/Controllers/SupabasePasswordRecoveryController.php:12
 * @route '/password/recovery'
 */
show.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\SupabasePasswordRecoveryController::show
 * @see app/Http/Controllers/SupabasePasswordRecoveryController.php:12
 * @route '/password/recovery'
 */
    const showForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\SupabasePasswordRecoveryController::show
 * @see app/Http/Controllers/SupabasePasswordRecoveryController.php:12
 * @route '/password/recovery'
 */
        showForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\SupabasePasswordRecoveryController::show
 * @see app/Http/Controllers/SupabasePasswordRecoveryController.php:12
 * @route '/password/recovery'
 */
        showForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    show.form = showForm
/**
* @see \App\Http\Controllers\SupabasePasswordRecoveryController::sendRecoveryEmail
 * @see app/Http/Controllers/SupabasePasswordRecoveryController.php:20
 * @route '/password/recovery/email'
 */
export const sendRecoveryEmail = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: sendRecoveryEmail.url(options),
    method: 'post',
})

sendRecoveryEmail.definition = {
    methods: ["post"],
    url: '/password/recovery/email',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\SupabasePasswordRecoveryController::sendRecoveryEmail
 * @see app/Http/Controllers/SupabasePasswordRecoveryController.php:20
 * @route '/password/recovery/email'
 */
sendRecoveryEmail.url = (options?: RouteQueryOptions) => {
    return sendRecoveryEmail.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\SupabasePasswordRecoveryController::sendRecoveryEmail
 * @see app/Http/Controllers/SupabasePasswordRecoveryController.php:20
 * @route '/password/recovery/email'
 */
sendRecoveryEmail.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: sendRecoveryEmail.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\SupabasePasswordRecoveryController::sendRecoveryEmail
 * @see app/Http/Controllers/SupabasePasswordRecoveryController.php:20
 * @route '/password/recovery/email'
 */
    const sendRecoveryEmailForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: sendRecoveryEmail.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\SupabasePasswordRecoveryController::sendRecoveryEmail
 * @see app/Http/Controllers/SupabasePasswordRecoveryController.php:20
 * @route '/password/recovery/email'
 */
        sendRecoveryEmailForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: sendRecoveryEmail.url(options),
            method: 'post',
        })
    
    sendRecoveryEmail.form = sendRecoveryEmailForm
/**
* @see \App\Http\Controllers\SupabasePasswordRecoveryController::updatePassword
 * @see app/Http/Controllers/SupabasePasswordRecoveryController.php:53
 * @route '/password/recovery/update'
 */
export const updatePassword = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updatePassword.url(options),
    method: 'post',
})

updatePassword.definition = {
    methods: ["post"],
    url: '/password/recovery/update',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\SupabasePasswordRecoveryController::updatePassword
 * @see app/Http/Controllers/SupabasePasswordRecoveryController.php:53
 * @route '/password/recovery/update'
 */
updatePassword.url = (options?: RouteQueryOptions) => {
    return updatePassword.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\SupabasePasswordRecoveryController::updatePassword
 * @see app/Http/Controllers/SupabasePasswordRecoveryController.php:53
 * @route '/password/recovery/update'
 */
updatePassword.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updatePassword.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\SupabasePasswordRecoveryController::updatePassword
 * @see app/Http/Controllers/SupabasePasswordRecoveryController.php:53
 * @route '/password/recovery/update'
 */
    const updatePasswordForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updatePassword.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\SupabasePasswordRecoveryController::updatePassword
 * @see app/Http/Controllers/SupabasePasswordRecoveryController.php:53
 * @route '/password/recovery/update'
 */
        updatePasswordForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updatePassword.url(options),
            method: 'post',
        })
    
    updatePassword.form = updatePasswordForm
const SupabasePasswordRecoveryController = { show, sendRecoveryEmail, updatePassword }

export default SupabasePasswordRecoveryController