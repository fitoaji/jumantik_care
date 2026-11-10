import PemeriksaanApiController from './PemeriksaanApiController'
import TokenController from './TokenController'
const Api = {
    PemeriksaanApiController: Object.assign(PemeriksaanApiController, PemeriksaanApiController),
TokenController: Object.assign(TokenController, TokenController),
}

export default Api