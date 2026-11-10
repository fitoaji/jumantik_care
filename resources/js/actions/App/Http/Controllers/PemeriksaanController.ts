import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\PemeriksaanController::index
 * @see app/Http/Controllers/PemeriksaanController.php:19
 * @route '/pemeriksaan'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/pemeriksaan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PemeriksaanController::index
 * @see app/Http/Controllers/PemeriksaanController.php:19
 * @route '/pemeriksaan'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PemeriksaanController::index
 * @see app/Http/Controllers/PemeriksaanController.php:19
 * @route '/pemeriksaan'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\PemeriksaanController::index
 * @see app/Http/Controllers/PemeriksaanController.php:19
 * @route '/pemeriksaan'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\PemeriksaanController::index
 * @see app/Http/Controllers/PemeriksaanController.php:19
 * @route '/pemeriksaan'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\PemeriksaanController::index
 * @see app/Http/Controllers/PemeriksaanController.php:19
 * @route '/pemeriksaan'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\PemeriksaanController::index
 * @see app/Http/Controllers/PemeriksaanController.php:19
 * @route '/pemeriksaan'
 */
        indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
/**
* @see \App\Http\Controllers\PemeriksaanController::create
 * @see app/Http/Controllers/PemeriksaanController.php:98
 * @route '/pemeriksaan/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/pemeriksaan/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PemeriksaanController::create
 * @see app/Http/Controllers/PemeriksaanController.php:98
 * @route '/pemeriksaan/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PemeriksaanController::create
 * @see app/Http/Controllers/PemeriksaanController.php:98
 * @route '/pemeriksaan/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\PemeriksaanController::create
 * @see app/Http/Controllers/PemeriksaanController.php:98
 * @route '/pemeriksaan/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\PemeriksaanController::create
 * @see app/Http/Controllers/PemeriksaanController.php:98
 * @route '/pemeriksaan/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\PemeriksaanController::create
 * @see app/Http/Controllers/PemeriksaanController.php:98
 * @route '/pemeriksaan/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\PemeriksaanController::create
 * @see app/Http/Controllers/PemeriksaanController.php:98
 * @route '/pemeriksaan/create'
 */
        createForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    create.form = createForm
/**
* @see \App\Http\Controllers\PemeriksaanController::store
 * @see app/Http/Controllers/PemeriksaanController.php:176
 * @route '/pemeriksaan'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/pemeriksaan',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\PemeriksaanController::store
 * @see app/Http/Controllers/PemeriksaanController.php:176
 * @route '/pemeriksaan'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PemeriksaanController::store
 * @see app/Http/Controllers/PemeriksaanController.php:176
 * @route '/pemeriksaan'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\PemeriksaanController::store
 * @see app/Http/Controllers/PemeriksaanController.php:176
 * @route '/pemeriksaan'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\PemeriksaanController::store
 * @see app/Http/Controllers/PemeriksaanController.php:176
 * @route '/pemeriksaan'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\PemeriksaanController::editRevision
 * @see app/Http/Controllers/PemeriksaanController.php:330
 * @route '/pemeriksaan/revisi/{tanggal}'
 */
export const editRevision = (args: { tanggal: string | number } | [tanggal: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: editRevision.url(args, options),
    method: 'get',
})

editRevision.definition = {
    methods: ["get","head"],
    url: '/pemeriksaan/revisi/{tanggal}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PemeriksaanController::editRevision
 * @see app/Http/Controllers/PemeriksaanController.php:330
 * @route '/pemeriksaan/revisi/{tanggal}'
 */
editRevision.url = (args: { tanggal: string | number } | [tanggal: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { tanggal: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    tanggal: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        tanggal: args.tanggal,
                }

    return editRevision.definition.url
            .replace('{tanggal}', parsedArgs.tanggal.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PemeriksaanController::editRevision
 * @see app/Http/Controllers/PemeriksaanController.php:330
 * @route '/pemeriksaan/revisi/{tanggal}'
 */
editRevision.get = (args: { tanggal: string | number } | [tanggal: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: editRevision.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\PemeriksaanController::editRevision
 * @see app/Http/Controllers/PemeriksaanController.php:330
 * @route '/pemeriksaan/revisi/{tanggal}'
 */
editRevision.head = (args: { tanggal: string | number } | [tanggal: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: editRevision.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\PemeriksaanController::editRevision
 * @see app/Http/Controllers/PemeriksaanController.php:330
 * @route '/pemeriksaan/revisi/{tanggal}'
 */
    const editRevisionForm = (args: { tanggal: string | number } | [tanggal: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: editRevision.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\PemeriksaanController::editRevision
 * @see app/Http/Controllers/PemeriksaanController.php:330
 * @route '/pemeriksaan/revisi/{tanggal}'
 */
        editRevisionForm.get = (args: { tanggal: string | number } | [tanggal: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: editRevision.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\PemeriksaanController::editRevision
 * @see app/Http/Controllers/PemeriksaanController.php:330
 * @route '/pemeriksaan/revisi/{tanggal}'
 */
        editRevisionForm.head = (args: { tanggal: string | number } | [tanggal: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: editRevision.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    editRevision.form = editRevisionForm
/**
* @see \App\Http\Controllers\PemeriksaanController::updateRevision
 * @see app/Http/Controllers/PemeriksaanController.php:395
 * @route '/pemeriksaan/revisi'
 */
export const updateRevision = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateRevision.url(options),
    method: 'put',
})

updateRevision.definition = {
    methods: ["put"],
    url: '/pemeriksaan/revisi',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\PemeriksaanController::updateRevision
 * @see app/Http/Controllers/PemeriksaanController.php:395
 * @route '/pemeriksaan/revisi'
 */
updateRevision.url = (options?: RouteQueryOptions) => {
    return updateRevision.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PemeriksaanController::updateRevision
 * @see app/Http/Controllers/PemeriksaanController.php:395
 * @route '/pemeriksaan/revisi'
 */
updateRevision.put = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateRevision.url(options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\PemeriksaanController::updateRevision
 * @see app/Http/Controllers/PemeriksaanController.php:395
 * @route '/pemeriksaan/revisi'
 */
    const updateRevisionForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateRevision.url({
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\PemeriksaanController::updateRevision
 * @see app/Http/Controllers/PemeriksaanController.php:395
 * @route '/pemeriksaan/revisi'
 */
        updateRevisionForm.put = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateRevision.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    updateRevision.form = updateRevisionForm
const PemeriksaanController = { index, create, store, editRevision, updateRevision }

export default PemeriksaanController