import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Api\TokenController::destroy
 * @see app/Http/Controllers/Api/TokenController.php:40
 * @route '/api/token'
 */
const destroy56ca5eb7f0eaef97bf58b3a3a2d37cf7 = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy56ca5eb7f0eaef97bf58b3a3a2d37cf7.url(options),
    method: 'delete',
})

destroy56ca5eb7f0eaef97bf58b3a3a2d37cf7.definition = {
    methods: ["delete"],
    url: '/api/token',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Api\TokenController::destroy
 * @see app/Http/Controllers/Api/TokenController.php:40
 * @route '/api/token'
 */
destroy56ca5eb7f0eaef97bf58b3a3a2d37cf7.url = (options?: RouteQueryOptions) => {
    return destroy56ca5eb7f0eaef97bf58b3a3a2d37cf7.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\TokenController::destroy
 * @see app/Http/Controllers/Api/TokenController.php:40
 * @route '/api/token'
 */
destroy56ca5eb7f0eaef97bf58b3a3a2d37cf7.delete = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy56ca5eb7f0eaef97bf58b3a3a2d37cf7.url(options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Api\TokenController::destroy
 * @see app/Http/Controllers/Api/TokenController.php:40
 * @route '/api/token'
 */
    const destroy56ca5eb7f0eaef97bf58b3a3a2d37cf7Form = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy56ca5eb7f0eaef97bf58b3a3a2d37cf7.url({
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\TokenController::destroy
 * @see app/Http/Controllers/Api/TokenController.php:40
 * @route '/api/token'
 */
        destroy56ca5eb7f0eaef97bf58b3a3a2d37cf7Form.delete = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy56ca5eb7f0eaef97bf58b3a3a2d37cf7.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy56ca5eb7f0eaef97bf58b3a3a2d37cf7.form = destroy56ca5eb7f0eaef97bf58b3a3a2d37cf7Form
    /**
* @see \App\Http\Controllers\Api\TokenController::destroy
 * @see app/Http/Controllers/Api/TokenController.php:40
 * @route '/token'
 */
const destroye36216a203c1cd7b12c66237b1c4d4ba = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroye36216a203c1cd7b12c66237b1c4d4ba.url(options),
    method: 'delete',
})

destroye36216a203c1cd7b12c66237b1c4d4ba.definition = {
    methods: ["delete"],
    url: '/token',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Api\TokenController::destroy
 * @see app/Http/Controllers/Api/TokenController.php:40
 * @route '/token'
 */
destroye36216a203c1cd7b12c66237b1c4d4ba.url = (options?: RouteQueryOptions) => {
    return destroye36216a203c1cd7b12c66237b1c4d4ba.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\TokenController::destroy
 * @see app/Http/Controllers/Api/TokenController.php:40
 * @route '/token'
 */
destroye36216a203c1cd7b12c66237b1c4d4ba.delete = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroye36216a203c1cd7b12c66237b1c4d4ba.url(options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Api\TokenController::destroy
 * @see app/Http/Controllers/Api/TokenController.php:40
 * @route '/token'
 */
    const destroye36216a203c1cd7b12c66237b1c4d4baForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroye36216a203c1cd7b12c66237b1c4d4ba.url({
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\TokenController::destroy
 * @see app/Http/Controllers/Api/TokenController.php:40
 * @route '/token'
 */
        destroye36216a203c1cd7b12c66237b1c4d4baForm.delete = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroye36216a203c1cd7b12c66237b1c4d4ba.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroye36216a203c1cd7b12c66237b1c4d4ba.form = destroye36216a203c1cd7b12c66237b1c4d4baForm

/**
* Multiple routes resolve to \App\Http\Controllers\Api\TokenController::destroy, so this export is a
* dictionary keyed by URI rather than a callable, with the verbs prefixed where two routes share a URI.
* Call a specific route with `destroy['<key>'](...)`, or import the route by name from your
* generated `routes/` directory.
*/
export const destroy = {
    '/api/token': destroy56ca5eb7f0eaef97bf58b3a3a2d37cf7,
    '/token': destroye36216a203c1cd7b12c66237b1c4d4ba,
}

/**
* @see \App\Http\Controllers\Api\TokenController::store
 * @see app/Http/Controllers/Api/TokenController.php:14
 * @route '/api/token'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/api/token',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\TokenController::store
 * @see app/Http/Controllers/Api/TokenController.php:14
 * @route '/api/token'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\TokenController::store
 * @see app/Http/Controllers/Api/TokenController.php:14
 * @route '/api/token'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\TokenController::store
 * @see app/Http/Controllers/Api/TokenController.php:14
 * @route '/api/token'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\TokenController::store
 * @see app/Http/Controllers/Api/TokenController.php:14
 * @route '/api/token'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
const TokenController = { destroy, store }

export default TokenController