import Api from './Api'
import SupabasePasswordRecoveryController from './SupabasePasswordRecoveryController'
import DashboardController from './DashboardController'
import PemeriksaanController from './PemeriksaanController'
import KetuaJumantikController from './KetuaJumantikController'
import EnkripsiController from './EnkripsiController'
import Settings from './Settings'
const Controllers = {
    Api: Object.assign(Api, Api),
SupabasePasswordRecoveryController: Object.assign(SupabasePasswordRecoveryController, SupabasePasswordRecoveryController),
DashboardController: Object.assign(DashboardController, DashboardController),
PemeriksaanController: Object.assign(PemeriksaanController, PemeriksaanController),
KetuaJumantikController: Object.assign(KetuaJumantikController, KetuaJumantikController),
EnkripsiController: Object.assign(EnkripsiController, EnkripsiController),
Settings: Object.assign(Settings, Settings),
}

export default Controllers