import moment from "moment";

export interface Course {
  id: number;
  name: string;
  degree: string;
  program: string;
  timeStart: string;
  timeEnd: string;
  dates: string[];
  studentCount: number;
  interval: IntervalType;
  semester: Semester;
  weekday: Weekday;
  finalEvaluationDate: Date;
}

export interface Semester {
  semesterId: number;
  semesterName: string;
  startDate: Date;
  endDate: Date;
}

export const INTERVAL_TYPE = {
  WEEKLY: "WEEKLY",
  BIWEEKLY: "BIWEEKLY",
  MONTHLY: "MONTHLY",
} as const;

export type IntervalType = typeof INTERVAL_TYPE[keyof typeof INTERVAL_TYPE];

export const WEEKDAY_TYPE = {
  MONDAY: "MONDAY",
  TUESDAY: "TUESDAY",
  WEDNESDAY: "WEDNESDAY",
  THURSDAY: "THURSDAY",
  FRIDAY: "FRIDAY",
  SATURDAY: "SATURDAY",
  SUNDAY: "SUNDAY",
} as const;

export type Weekday = typeof WEEKDAY_TYPE[keyof typeof WEEKDAY_TYPE];

export function formatWeekday(weekday: Weekday) {
  switch (weekday) {
    case WEEKDAY_TYPE.MONDAY:
      return "Mo,";
    case WEEKDAY_TYPE.TUESDAY:
      return "Di,";
    case WEEKDAY_TYPE.WEDNESDAY:
      return "Mi,";
    case WEEKDAY_TYPE.THURSDAY:
      return "Do,";
    case WEEKDAY_TYPE.FRIDAY:
      return "Fr,";
    case WEEKDAY_TYPE.SATURDAY:
      return "Sa,";
    case WEEKDAY_TYPE.SUNDAY:
      return "So,";
    default:
      return weekday;
  }
}

export function formatCourseTime(course: Course, withInterval?: boolean) {
  if (!course) return;
  const timeStart = moment(course.timeStart, "HH:mm:ss").format("HH:mm");
  const timeEnd = moment(course.timeEnd, "HH:mm:ss").format("HH:mm");
  if (withInterval) {
    const courseTimeFormatted = `
    ${formatWeekday(course.weekday)}
              ${timeStart}-${timeEnd}
               |
               ${course.interval?.toLocaleLowerCase()}`;
    return courseTimeFormatted;
  }
  const courseTimeFormatted = `
  ${formatWeekday(course.weekday)} ${timeStart}-${timeEnd}`;
  return courseTimeFormatted;
}

export function calculateIsLive(timeStart: string, timeEnd: string): boolean {
  const format = "HH:mm:ss";
  const timestampNow = moment(moment(Date.now()), format);
  const lectureStart = moment(timeStart, format);
  const lectureEnd = moment(timeEnd, format);
  const isLive = timestampNow.isBetween(lectureStart, lectureEnd)
    ? true
    : false;
  return isLive;
}

export function formatProgram(course: Course) {
  const degree =
    course.degree.charAt(0) + course.degree.substring(1).toLowerCase();
  return `${course.program} (${degree})`;
}
