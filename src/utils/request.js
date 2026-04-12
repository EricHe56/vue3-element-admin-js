import store from "@/store";
import { getToken } from "@/utils/auth";
import axios from "axios";
import { ElMessageBox } from "element-plus";

// create an axios instance
const service = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_API, // url = base url + request url
  // withCredentials: true, // send cookies when cross-domain requests
  timeout: 120000, // request timeout
});

// request interceptor
service.interceptors.request.use(
  (config) => {
    // do something before request is sent

    if (store.getters.token) {
      // let each request carry token
      // ['X-Token'] is a custom headers key
      // please modify it according to the actual situation
      config.headers["X-Token"] = getToken();
    }
    return config;
  },
  (error) => {
    // do something with request error
    console.log(error); // for debug
    return Promise.reject(error);
  }
);

// response interceptor
service.interceptors.response.use(
  /**
   * If you want to get http information such as headers or status
   * Please return  response => response
   */

  /**
   * Determine the request status by custom code
   * Here is just an example
   * You can also judge the status by HTTP Status Code
   */
  (response) => {
    const res = response.data;

    // if the custom code is not 0, it is judged as an error.
    if (res.code !== 0) {
      let errMsg = res.message || "Error";
      if (typeof res.data === "string" && res.data !== "") {
        errMsg += ": " + res.data;
      }
      console.log(errMsg);

      if (res.code === 50008 || res.code === 50012 || res.code === 50014) {
        // to re-login
        ElMessageBox.confirm(
          "You have been logged out, you can cancel to stay on this page, or log in again",
          "Confirm logout",
          {
            confirmButtonText: "Re-Login",
            cancelButtonText: "Cancel",
            type: "warning",
          }
        ).then(() => {
          store.dispatch("backend_user/resetToken").then(() => {
            location.reload();
          });
        });
      }
      if (res.code === -1) {
        if (
          response.request.responseURL.includes("page") ||
          response.request.responseURL.includes("logout")
        ) {
          // to re-login
          ElMessageBox.confirm("您已经登出, 您可以停留在此页面或重新登录", "确认登出", {
            confirmButtonText: "重新登录",
            cancelButtonText: "取消",
            type: "warning",
          }).then(() => {
            const curPermission = {
              admin: false,
              info_edit: false,
              approve: false,
              publish: false,
              data_analysis: false,
              security_auditing: false,
              security_management: false,
            };
            store.commit("backend_user/SET_INFOR_PERMISSION", curPermission);
            store.commit("app/SET_CUR_USER_PERMISSION", curPermission);
            store.commit("app/SET_LANGUAGES", []);
            store.dispatch("backend_user/resetUser").then(() => {
              location.href = import.meta.env.VITE_APP_WEB_ACCESS_PATH || "/web-admin/";
            });
            store.dispatch("backend_user/resetToken").then(() => {
              location.reload();
            });
          });
        }
      }

      const error = new Error(errMsg);
      error.data = res;
      return Promise.reject(error);
    } else {
      return res;
    }
  },
  (error) => {
    console.log("err" + error); // for debug
    return Promise.reject(error);
  }
);

export default service;
