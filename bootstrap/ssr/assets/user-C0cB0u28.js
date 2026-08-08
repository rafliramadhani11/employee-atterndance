import { t as queryParams } from "./wayfinder-DWR5gBF9.js";
//#region resources/js/routes/user/index.ts
/**
* @see \App\Http\Controllers\UserController::index
* @see app/Http/Controllers/UserController.php:11
* @route '/app/user/index'
*/
var index = (options) => ({
	url: index.url(options),
	method: "get"
});
index.definition = {
	methods: ["get", "head"],
	url: "/app/user/index"
};
/**
* @see \App\Http\Controllers\UserController::index
* @see app/Http/Controllers/UserController.php:11
* @route '/app/user/index'
*/
index.url = (options) => {
	return index.definition.url + queryParams(options);
};
/**
* @see \App\Http\Controllers\UserController::index
* @see app/Http/Controllers/UserController.php:11
* @route '/app/user/index'
*/
index.get = (options) => ({
	url: index.url(options),
	method: "get"
});
/**
* @see \App\Http\Controllers\UserController::index
* @see app/Http/Controllers/UserController.php:11
* @route '/app/user/index'
*/
index.head = (options) => ({
	url: index.url(options),
	method: "head"
});
Object.assign(index, index);
//#endregion
export { index as t };

//# sourceMappingURL=user-C0cB0u28.js.map