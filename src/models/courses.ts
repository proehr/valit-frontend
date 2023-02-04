import { DateTimeFormat, DateTimeFormats } from "@intlify/core-base";

export interface Courses{
    id: number,
    name: string,
    degree:string,
    timeStart: DateTimeFormats,
    timeEnd: DateTimeFormats,
    dates:DateTimeFormat,
    studentcount:number,
    interval:string,
    semester:{
       semesterId:number,
       semesterName:String,
       startDate:DateTimeFormat,
       endDate:DateTimeFormat,
    },
    weekday:String,

}

