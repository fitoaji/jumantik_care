import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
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
const token = {
    store: Object.assign(store, store),
}

export default token