import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\PemeriksaanController::edit
 * @see app/Http/Controllers/PemeriksaanController.php:330
 * @route '/pemeriksaan/revisi/{tanggal}'
 */
export const edit = (args: { tanggal: string | number } | [tanggal: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/pemeriksaan/revisi/{tanggal}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PemeriksaanController::edit
 * @see app/Http/Controllers/PemeriksaanController.php:330
 * @route '/pemeriksaan/revisi/{tanggal}'
 */
edit.url = (args: { tanggal: string | number } | [tanggal: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return edit.definition.url
            .replace('{tanggal}', parsedArgs.tanggal.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PemeriksaanController::edit
 * @see app/Http/Controllers/PemeriksaanController.php:330
 * @route '/pemeriksaan/revisi/{tanggal}'
 */
edit.get = (args: { tanggal: string | number } | [tanggal: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\PemeriksaanController::edit
 * @see app/Http/Controllers/PemeriksaanController.php:330
 * @route '/pemeriksaan/revisi/{tanggal}'
 */
edit.head = (args: { tanggal: string | number } | [tanggal: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\PemeriksaanController::edit
 * @see app/Http/Controllers/PemeriksaanController.php:330
 * @route '/pemeriksaan/revisi/{tanggal}'
 */
    const editForm = (args: { tanggal: string | number } | [tanggal: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\PemeriksaanController::edit
 * @see app/Http/Controllers/PemeriksaanController.php:330
 * @route '/pemeriksaan/revisi/{tanggal}'
 */
        editForm.get = (args: { tanggal: string | number } | [tanggal: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\PemeriksaanController::edit
 * @see app/Http/Controllers/PemeriksaanController.php:330
 * @route '/pemeriksaan/revisi/{tanggal}'
 */
        editForm.head = (args: { tanggal: string | number } | [tanggal: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    edit.form = editForm
/**
* @see \App\Http\Controllers\PemeriksaanController::update
 * @see app/Http/Controllers/PemeriksaanController.php:395
 * @route '/pemeriksaan/revisi'
 */
export const update = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/pemeriksaan/revisi',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\PemeriksaanController::update
 * @see app/Http/Controllers/PemeriksaanController.php:395
 * @route '/pemeriksaan/revisi'
 */
update.url = (options?: RouteQueryOptions) => {
    return update.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PemeriksaanController::update
 * @see app/Http/Controllers/PemeriksaanController.php:395
 * @route '/pemeriksaan/revisi'
 */
update.put = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\PemeriksaanController::update
 * @see app/Http/Controllers/PemeriksaanController.php:395
 * @route '/pemeriksaan/revisi'
 */
    const updateForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url({
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\PemeriksaanController::update
 * @see app/Http/Controllers/PemeriksaanController.php:395
 * @route '/pemeriksaan/revisi'
 */
        updateForm.put = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
const revisi = {
    edit: Object.assign(edit, edit),
update: Object.assign(update, update),
}

export default revisi