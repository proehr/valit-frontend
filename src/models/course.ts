import moment from "moment";

export interface Course {
  id: number;
  name: string;
  degree: string;
  program: string;
  timeStart: string;
  timeEnd: string;
  dates: Date[];
  studentCount: number;
  interval: IntervalType;
  semester: Semester;
  weekday: Weekday;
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
  const timeStart = moment(course.timeStart, "HH:mm:ss").format("hh:mm a");
  const timeEnd = moment(course.timeEnd, "HH:mm:ss").format("hh:mm a");
  if (withInterval) {
    const courseTimeFormatted = `
    ${formatWeekday(course.weekday)}
              ${timeStart}-${timeEnd}
               |
               ${course.interval.toLocaleLowerCase()}`;
    return courseTimeFormatted;
  }
  const courseTimeFormatted = `
  ${formatWeekday(course.weekday)} ${timeStart}-${timeEnd}`;
  return courseTimeFormatted;
}

export function formatProgram(course: Course) {
  const degree = course.degree.charAt(0) + course.degree.substring(1).toLowerCase()
  return `${course.program} (${degree})`
}
