import data from "../contents.json";
const {
  about,
  history,
  vision_mission,
  committee,
  flagship_event,
  optional_extras,
} = data;
const demo = about.name + " · Demo content — fictional organisation. ";
export const descriptions = {
  home: demo + about.full_name + ". " + about.tagline,
  history: demo + history.intro,
  mission: demo + vision_mission.vision,
  committee: demo + committee.intro,
  festival: demo + flagship_event.name + ". " + flagship_event.tagline,
  join:
    demo +
    optional_extras.get_involved[0].title +
    ". " +
    optional_extras.get_involved[0].body,
};

/*
 * Bundle-size note: main.js only needs the six short meta strings, but
 * importing them from here used to pull the full contents.json into the
 * entry chunk. Keep this module free of runtime imports from main.js —
 * it is re-exported through descriptions-runtime.js (plain strings) for
 * the router hook instead.
 */
