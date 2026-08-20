import AuthController from './AuthController'
import UserController from './UserController'
import RoleController from './RoleController'
const Controllers = {
    AuthController: Object.assign(AuthController, AuthController),
UserController: Object.assign(UserController, UserController),
RoleController: Object.assign(RoleController, RoleController),
}

export default Controllers