import SupabasePasswordRecoveryController from './SupabasePasswordRecoveryController'
import DashboardController from './DashboardController'
import PemeriksaanController from './PemeriksaanController'
import KetuaJumantikController from './KetuaJumantikController'
import Settings from './Settings'
const Controllers = {
    SupabasePasswordRecoveryController: Object.assign(SupabasePasswordRecoveryController, SupabasePasswordRecoveryController),
DashboardController: Object.assign(DashboardController, DashboardController),
PemeriksaanController: Object.assign(PemeriksaanController, PemeriksaanController),
KetuaJumantikController: Object.assign(KetuaJumantikController, KetuaJumantikController),
Settings: Object.assign(Settings, Settings),
}

export default Controllers