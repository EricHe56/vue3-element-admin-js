import { getSettings, getPendingrReviewCnt } from "@/api/system-settings";
import Cookies from "js-cookie";

const state = {
  sidebar: {
    opened: Cookies.get("sidebarStatus") ? !!+Cookies.get("sidebarStatus") : true,
    withoutAnimation: false,
  },
  device: "desktop",
  sysSettings: [],
  curUserPermission: {
    admin: false,
    info_edit: false,
    approve: false,
    publish: false,
    data_analysis: false,
    security_auditing: false,
    security_management: false,
  },
  languages: JSON.parse(localStorage.getItem("sys_languages")) || [],
  subBreadcrumbs: [
    {
      title: "",
      addFormShow: false,
      editFormShow: false,
      subFormShow: false,
      missionFormShow: false,
      quizFormShow: false,
    },
  ],
  lastPath: "",
  showTypes: [
    "无",
    "详情文章",
    "纯图片",
    "纯视频",
    "外部网页跳转",
    "公众号文章跳转",
    "外部小程序跳转",
  ],
  homepageMouduleShowType: ["无", "竖向赛道", "横向赛道", "竖向卡片", "横向卡片"],
  workStatuslist: ["草稿", "等待审核", "审核通过", "审核失败"],
  OrderCancelReason: ["已售罄", "未及时付款", "极端天气", "其他特殊原因"],
  pendingReviewCnt: {
    PiplCnt: 0,
    PrivacyPolicyCnt: 0,
    TermAndConditionsCnt: 0,
    notificationInfoCnt: 0,
  },
  wechatMiniproRichTextTags: [
    { node: "a", attributes: [] },
    { node: "abbr", attributes: [] },
    { node: "address", attributes: [] },
    { node: "article", attributes: [] },
    { node: "aside", attributes: [] },
    { node: "b", attributes: [] },
    { node: "bdi", attributes: [] },
    { node: "bdo", attributes: ["dir"] },
    { node: "big", attributes: [] },
    { node: "blockquote", attributes: [] },
    { node: "br", attributes: [] },
    { node: "caption", attributes: [] },
    { node: "center", attributes: [] },
    { node: "cite", attributes: [] },
    { node: "code", attributes: [] },
    { node: "col", attributes: ["span", "width"] },
    { node: "colgroup", attributes: ["span", "width"] },
    { node: "dd", attributes: [] },
    { node: "del", attributes: [] },
    { node: "div", attributes: [] },
    { node: "dl", attributes: [] },
    { node: "dt", attributes: [] },
    { node: "em", attributes: [] },
    { node: "fieldset", attributes: [] },
    { node: "font", attributes: [] },
    { node: "footer", attributes: [] },
    { node: "h1", attributes: [] },
    { node: "h2", attributes: [] },
    { node: "h3", attributes: [] },
    { node: "h4", attributes: [] },
    { node: "h5", attributes: [] },
    { node: "h6", attributes: [] },
    { node: "header", attributes: [] },
    { node: "hr", attributes: [] },
    { node: "i", attributes: [] },
    { node: "img", attributes: ["alt", "src", "height", "width"] },
    { node: "ins", attributes: [] },
    { node: "label", attributes: [] },
    { node: "legend", attributes: [] },
    { node: "li", attributes: [] },
    { node: "mark", attributes: [] },
    { node: "nav", attributes: [] },
    { node: "ol", attributes: ["start", "type"] },
    { node: "p", attributes: [] },
    { node: "pre", attributes: [] },
    { node: "q", attributes: [] },
    { node: "rt", attributes: [] },
    { node: "ruby", attributes: [] },
    { node: "s", attributes: [] },
    { node: "section", attributes: [] },
    { node: "small", attributes: [] },
    { node: "span", attributes: [] },
    { node: "strong", attributes: [] },
    { node: "sub", attributes: [] },
    { node: "sup", attributes: [] },
    { node: "table", attributes: ["width"] },
    { node: "tbody", attributes: [] },
    { node: "td", attributes: ["colspan", "height", "rowspan", "width"] },
    { node: "tfoot", attributes: [] },
    { node: "th", attributes: ["colspan", "height", "rowspan", "width"] },
    { node: "thead", attributes: [] },
    { node: "tr", attributes: ["colspan", "height", "rowspan", "width"] },
    { node: "tt", attributes: [] },
    { node: "u", attributes: [] },
    { node: "ul", attributes: [] },
  ],
};

const mutations = {
  TOGGLE_SIDEBAR: (state) => {
    state.sidebar.opened = !state.sidebar.opened;
    state.sidebar.opened = true; // always open
    state.sidebar.withoutAnimation = false;
    if (state.sidebar.opened) {
      Cookies.set("sidebarStatus", 1);
    } else {
      Cookies.set("sidebarStatus", 0);
    }
  },
  CLOSE_SIDEBAR: (state, withoutAnimation) => {
    // Cookies.set('sidebarStatus', 0)
    // state.sidebar.opened = false
    // state.sidebar.withoutAnimation = withoutAnimation
    Cookies.set("sidebarStatus", 1);
    state.sidebar.opened = true;
    state.sidebar.withoutAnimation = withoutAnimation;
  },
  TOGGLE_DEVICE: (state, device) => {
    state.device = device;
  },
  SET_SYS_SETTINGS(state, resData) {
    state.sysSettings = resData;
  },
  SET_CUR_USER_PERMISSION(state, resData) {
    state.curUserPermission = resData;
  },
  SET_LANGUAGES(state, resData) {
    state.languages = resData;
    localStorage.setItem("sys_languages", JSON.stringify(resData));
  },
  SET_SUB_BREADCRUMBS_INIT(state, payload) {
    state.subBreadcrumbs = [
      {
        title: (payload && payload.title) || "",
        addFormShow: false,
        editFormShow: false,
        subFormShow: false,
        missionFormShow: false,
        quizFormShow: false,
      },
    ];
    if (payload && payload.items) {
      state.subBreadcrumbs.push(...payload.items);
    }
    state.delFileList = [];
  },
  SET_SUB_BREADCRUMBS_PUSH(state, resData) {
    state.subBreadcrumbs.push(resData);
  },
  SET_SUB_BREADCRUMBS_POP(state) {
    state.subBreadcrumbs.pop();
  },
  SET_SUB_BREADCRUMB_DETAIL(state, resData) {
    if (resData.index >= state.subBreadcrumbs.length) return;
    state.subBreadcrumbs[resData.index][resData.formName] = resData.value;
    state.delFileList = [];
  },
  SET_LAST_PATH(state, resData) {
    state.lastPath = resData.path;
  },
  SET_DEL_FILE_LIST_PUSH(state, resData) {
    state.delFileList.push(resData);
  },
  SET_DEL_FILE_LIST_INIT(state) {
    state.delFileList = [];
  },
  SET_PENDING_REVIEW_CNT(state, resData) {
    state.pendingReviewCnt = resData;
  },
};

const actions = {
  toggleSideBar({ commit }) {
    commit("TOGGLE_SIDEBAR");
  },
  closeSideBar({ commit }, { withoutAnimation }) {
    // commit('CLOSE_SIDEBAR', withoutAnimation)
  },
  toggleDevice({ commit }, device) {
    // commit('TOGGLE_DEVICE', device)
  },
  setBreadcrumbPath({ commit }, breadcrumbPath) {
    commit("SET_BREADCRUMB_PATH", breadcrumbPath);
  },

  async getLanguages({ commit }) {
    await getSettings({ type: "language" })
      .then((resData) => {
        if (resData.code !== 0) return;
        resData = resData.data;
        commit("SET_LANGUAGES", resData.list);
      })
      .catch((err) => {
        console.log("system/getSystemSettings", err);
      });
  },
  async getSystemSettings({ commit }) {
    commit("TOGGLE_SIDEBAR");
    await getSettings({ type: "" })
      .then((resData) => {
        if (resData.code !== 0) return;
        resData = resData.data;
        commit("SET_SYS_SETTINGS", resData.list);
        commit(
          "SET_LANGUAGES",
          resData.list.filter((t) => t.type === "language").sort((a, b) => a.index - b.index)
        );
      })
      .catch((err) => {
        console.log("system/getSystemSettings", err);
      });

    getPendingrReviewCnt()
      .then((resData) => {
        if (resData.code !== 0) return;
        resData = resData.data;
        commit("SET_PENDING_REVIEW_CNT", {
          PiplCnt: resData.pipl_cnt,
          PrivacyPolicyCnt: resData.privacy_policy_cnt,
          TermAndConditionsCnt: resData.term_and_conditions_cnt,
          NotificationInfoCnt: resData.notification_info_cnt,
        });
      })
      .catch((err) => {
        console.log("getPendingrReviewCnt", err);
      });
  },
};

export default {
  namespaced: true,
  state,
  mutations,
  actions,
};
