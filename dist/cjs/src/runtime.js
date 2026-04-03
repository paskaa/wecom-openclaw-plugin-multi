'use strict';

let runtime = null;
function setWeComRuntime(r) {
    runtime = r;
}
function getWeComRuntime() {
    if (!runtime) {
        throw new Error("WeCom runtime not initialized - plugin not registered");
    }
    return runtime;
}

exports.getWeComRuntime = getWeComRuntime;
exports.setWeComRuntime = setWeComRuntime;
//# sourceMappingURL=runtime.js.map
