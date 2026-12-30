const load = require("./motion");
const modules = {
  AboutHero: 65295,
  Journey: 61434,
  HomeController: 49374,
  ProjectsView: 52656,
  CaseView: 23507,
  BodyAttrs: 53327,
  PageBoot: 17365,
  ServiceView: 98049,
  BlogBoot: 10397,
  ContactHere: 19496,
  MessageComposer: 83572,
};
module.exports = (name) => load(modules[name])[name];
