import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\KetuaJumantikController::index
 * @see app/Http/Controllers/KetuaJumantikController.php:38
 * @route '/ketua/laporan'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/ketua/laporan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\KetuaJumantikController::index
 * @see app/Http/Controllers/KetuaJumantikController.php:38
 * @route '/ketua/laporan'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\KetuaJumantikController::index
 * @see app/Http/Controllers/KetuaJumantikController.php:38
 * @route '/ketua/laporan'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\KetuaJumantikController::index
 * @see app/Http/Controllers/KetuaJumantikController.php:38
 * @route '/ketua/laporan'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\KetuaJumantikController::index
 * @see app/Http/Controllers/KetuaJumantikController.php:38
 * @route '/ketua/laporan'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\KetuaJumantikController::index
 * @see app/Http/Controllers/KetuaJumantikController.php:38
 * @route '/ketua/laporan'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\KetuaJumantikController::index
 * @see app/Http/Controllers/KetuaJumantikController.php:38
 * @route '/ketua/laporan'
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
* @see \App\Http\Controllers\KetuaJumantikController::approve
 * @see app/Http/Controllers/KetuaJumantikController.php:119
 * @route '/ketua/laporan/setujui'
 */
export const approve = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approve.url(options),
    method: 'post',
})

approve.definition = {
    methods: ["post"],
    url: '/ketua/laporan/setujui',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\KetuaJumantikController::approve
 * @see app/Http/Controllers/KetuaJumantikController.php:119
 * @route '/ketua/laporan/setujui'
 */
approve.url = (options?: RouteQueryOptions) => {
    return approve.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\KetuaJumantikController::approve
 * @see app/Http/Controllers/KetuaJumantikController.php:119
 * @route '/ketua/laporan/setujui'
 */
approve.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approve.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\KetuaJumantikController::approve
 * @see app/Http/Controllers/KetuaJumantikController.php:119
 * @route '/ketua/laporan/setujui'
 */
    const approveForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: approve.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\KetuaJumantikController::approve
 * @see app/Http/Controllers/KetuaJumantikController.php:119
 * @route '/ketua/laporan/setujui'
 */
        approveForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: approve.url(options),
            method: 'post',
        })
    
    approve.form = approveForm
/**
* @see \App\Http\Controllers\KetuaJumantikController::revise
 * @see app/Http/Controllers/KetuaJumantikController.php:151
 * @route '/ketua/laporan/revisi'
 */
export const revise = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: revise.url(options),
    method: 'post',
})

revise.definition = {
    methods: ["post"],
    url: '/ketua/laporan/revisi',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\KetuaJumantikController::revise
 * @see app/Http/Controllers/KetuaJumantikController.php:151
 * @route '/ketua/laporan/revisi'
 */
revise.url = (options?: RouteQueryOptions) => {
    return revise.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\KetuaJumantikController::revise
 * @see app/Http/Controllers/KetuaJumantikController.php:151
 * @route '/ketua/laporan/revisi'
 */
revise.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: revise.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\KetuaJumantikController::revise
 * @see app/Http/Controllers/KetuaJumantikController.php:151
 * @route '/ketua/laporan/revisi'
 */
    const reviseForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: revise.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\KetuaJumantikController::revise
 * @see app/Http/Controllers/KetuaJumantikController.php:151
 * @route '/ketua/laporan/revisi'
 */
        reviseForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: revise.url(options),
            method: 'post',
        })
    
    revise.form = reviseForm
const laporan = {
    index: Object.assign(index, index),
approve: Object.assign(approve, approve),
revise: Object.assign(revise, revise),
}

export default laporan