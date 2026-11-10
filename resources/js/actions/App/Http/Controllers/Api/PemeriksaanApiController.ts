import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Api\PemeriksaanApiController::index
 * @see app/Http/Controllers/Api/PemeriksaanApiController.php:16
 * @route '/api/pemeriksaan'
 */
const indexd0b30800918a02540d0a340639c268f9 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: indexd0b30800918a02540d0a340639c268f9.url(options),
    method: 'get',
})

indexd0b30800918a02540d0a340639c268f9.definition = {
    methods: ["get","head"],
    url: '/api/pemeriksaan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\PemeriksaanApiController::index
 * @see app/Http/Controllers/Api/PemeriksaanApiController.php:16
 * @route '/api/pemeriksaan'
 */
indexd0b30800918a02540d0a340639c268f9.url = (options?: RouteQueryOptions) => {
    return indexd0b30800918a02540d0a340639c268f9.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\PemeriksaanApiController::index
 * @see app/Http/Controllers/Api/PemeriksaanApiController.php:16
 * @route '/api/pemeriksaan'
 */
indexd0b30800918a02540d0a340639c268f9.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: indexd0b30800918a02540d0a340639c268f9.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\PemeriksaanApiController::index
 * @see app/Http/Controllers/Api/PemeriksaanApiController.php:16
 * @route '/api/pemeriksaan'
 */
indexd0b30800918a02540d0a340639c268f9.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: indexd0b30800918a02540d0a340639c268f9.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\PemeriksaanApiController::index
 * @see app/Http/Controllers/Api/PemeriksaanApiController.php:16
 * @route '/api/pemeriksaan'
 */
    const indexd0b30800918a02540d0a340639c268f9Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: indexd0b30800918a02540d0a340639c268f9.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\PemeriksaanApiController::index
 * @see app/Http/Controllers/Api/PemeriksaanApiController.php:16
 * @route '/api/pemeriksaan'
 */
        indexd0b30800918a02540d0a340639c268f9Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: indexd0b30800918a02540d0a340639c268f9.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\PemeriksaanApiController::index
 * @see app/Http/Controllers/Api/PemeriksaanApiController.php:16
 * @route '/api/pemeriksaan'
 */
        indexd0b30800918a02540d0a340639c268f9Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: indexd0b30800918a02540d0a340639c268f9.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    indexd0b30800918a02540d0a340639c268f9.form = indexd0b30800918a02540d0a340639c268f9Form
    /**
* @see \App\Http\Controllers\Api\PemeriksaanApiController::index
 * @see app/Http/Controllers/Api/PemeriksaanApiController.php:16
 * @route '/pemeriksaan'
 */
const index1a8d6c4d2587341baace0f51c0e525de = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index1a8d6c4d2587341baace0f51c0e525de.url(options),
    method: 'get',
})

index1a8d6c4d2587341baace0f51c0e525de.definition = {
    methods: ["get","head"],
    url: '/pemeriksaan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\PemeriksaanApiController::index
 * @see app/Http/Controllers/Api/PemeriksaanApiController.php:16
 * @route '/pemeriksaan'
 */
index1a8d6c4d2587341baace0f51c0e525de.url = (options?: RouteQueryOptions) => {
    return index1a8d6c4d2587341baace0f51c0e525de.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\PemeriksaanApiController::index
 * @see app/Http/Controllers/Api/PemeriksaanApiController.php:16
 * @route '/pemeriksaan'
 */
index1a8d6c4d2587341baace0f51c0e525de.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index1a8d6c4d2587341baace0f51c0e525de.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\PemeriksaanApiController::index
 * @see app/Http/Controllers/Api/PemeriksaanApiController.php:16
 * @route '/pemeriksaan'
 */
index1a8d6c4d2587341baace0f51c0e525de.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index1a8d6c4d2587341baace0f51c0e525de.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\PemeriksaanApiController::index
 * @see app/Http/Controllers/Api/PemeriksaanApiController.php:16
 * @route '/pemeriksaan'
 */
    const index1a8d6c4d2587341baace0f51c0e525deForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index1a8d6c4d2587341baace0f51c0e525de.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\PemeriksaanApiController::index
 * @see app/Http/Controllers/Api/PemeriksaanApiController.php:16
 * @route '/pemeriksaan'
 */
        index1a8d6c4d2587341baace0f51c0e525deForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index1a8d6c4d2587341baace0f51c0e525de.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\PemeriksaanApiController::index
 * @see app/Http/Controllers/Api/PemeriksaanApiController.php:16
 * @route '/pemeriksaan'
 */
        index1a8d6c4d2587341baace0f51c0e525deForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index1a8d6c4d2587341baace0f51c0e525de.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index1a8d6c4d2587341baace0f51c0e525de.form = index1a8d6c4d2587341baace0f51c0e525deForm

/**
* Multiple routes resolve to \App\Http\Controllers\Api\PemeriksaanApiController::index, so this export is a
* dictionary keyed by URI rather than a callable, with the verbs prefixed where two routes share a URI.
* Call a specific route with `index['<key>'](...)`, or import the route by name from your
* generated `routes/` directory.
*/
export const index = {
    '/api/pemeriksaan': indexd0b30800918a02540d0a340639c268f9,
    '/pemeriksaan': index1a8d6c4d2587341baace0f51c0e525de,
}

/**
* @see \App\Http\Controllers\Api\PemeriksaanApiController::store
 * @see app/Http/Controllers/Api/PemeriksaanApiController.php:107
 * @route '/api/pemeriksaan'
 */
const stored0b30800918a02540d0a340639c268f9 = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: stored0b30800918a02540d0a340639c268f9.url(options),
    method: 'post',
})

stored0b30800918a02540d0a340639c268f9.definition = {
    methods: ["post"],
    url: '/api/pemeriksaan',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\PemeriksaanApiController::store
 * @see app/Http/Controllers/Api/PemeriksaanApiController.php:107
 * @route '/api/pemeriksaan'
 */
stored0b30800918a02540d0a340639c268f9.url = (options?: RouteQueryOptions) => {
    return stored0b30800918a02540d0a340639c268f9.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\PemeriksaanApiController::store
 * @see app/Http/Controllers/Api/PemeriksaanApiController.php:107
 * @route '/api/pemeriksaan'
 */
stored0b30800918a02540d0a340639c268f9.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: stored0b30800918a02540d0a340639c268f9.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\PemeriksaanApiController::store
 * @see app/Http/Controllers/Api/PemeriksaanApiController.php:107
 * @route '/api/pemeriksaan'
 */
    const stored0b30800918a02540d0a340639c268f9Form = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: stored0b30800918a02540d0a340639c268f9.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\PemeriksaanApiController::store
 * @see app/Http/Controllers/Api/PemeriksaanApiController.php:107
 * @route '/api/pemeriksaan'
 */
        stored0b30800918a02540d0a340639c268f9Form.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: stored0b30800918a02540d0a340639c268f9.url(options),
            method: 'post',
        })
    
    stored0b30800918a02540d0a340639c268f9.form = stored0b30800918a02540d0a340639c268f9Form
    /**
* @see \App\Http\Controllers\Api\PemeriksaanApiController::store
 * @see app/Http/Controllers/Api/PemeriksaanApiController.php:107
 * @route '/pemeriksaan'
 */
const store1a8d6c4d2587341baace0f51c0e525de = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store1a8d6c4d2587341baace0f51c0e525de.url(options),
    method: 'post',
})

store1a8d6c4d2587341baace0f51c0e525de.definition = {
    methods: ["post"],
    url: '/pemeriksaan',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\PemeriksaanApiController::store
 * @see app/Http/Controllers/Api/PemeriksaanApiController.php:107
 * @route '/pemeriksaan'
 */
store1a8d6c4d2587341baace0f51c0e525de.url = (options?: RouteQueryOptions) => {
    return store1a8d6c4d2587341baace0f51c0e525de.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\PemeriksaanApiController::store
 * @see app/Http/Controllers/Api/PemeriksaanApiController.php:107
 * @route '/pemeriksaan'
 */
store1a8d6c4d2587341baace0f51c0e525de.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store1a8d6c4d2587341baace0f51c0e525de.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\PemeriksaanApiController::store
 * @see app/Http/Controllers/Api/PemeriksaanApiController.php:107
 * @route '/pemeriksaan'
 */
    const store1a8d6c4d2587341baace0f51c0e525deForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store1a8d6c4d2587341baace0f51c0e525de.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\PemeriksaanApiController::store
 * @see app/Http/Controllers/Api/PemeriksaanApiController.php:107
 * @route '/pemeriksaan'
 */
        store1a8d6c4d2587341baace0f51c0e525deForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store1a8d6c4d2587341baace0f51c0e525de.url(options),
            method: 'post',
        })
    
    store1a8d6c4d2587341baace0f51c0e525de.form = store1a8d6c4d2587341baace0f51c0e525deForm

/**
* Multiple routes resolve to \App\Http\Controllers\Api\PemeriksaanApiController::store, so this export is a
* dictionary keyed by URI rather than a callable, with the verbs prefixed where two routes share a URI.
* Call a specific route with `store['<key>'](...)`, or import the route by name from your
* generated `routes/` directory.
*/
export const store = {
    '/api/pemeriksaan': stored0b30800918a02540d0a340639c268f9,
    '/pemeriksaan': store1a8d6c4d2587341baace0f51c0e525de,
}

const PemeriksaanApiController = { index, store }

export default PemeriksaanApiController