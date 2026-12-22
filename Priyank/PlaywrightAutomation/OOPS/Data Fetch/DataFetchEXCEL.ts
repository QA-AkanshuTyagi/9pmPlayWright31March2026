/*
//Data Fetch from Excel/csv

// excel Data read>>>> Convert to JSON>>>> then read
// npm install xlsx
// upload excel
// create a ts file

import * as XLSX from "xlsx" // XLSX -- declare 

export function readexcel(filepath, sheetname){

const excel = XLSX.readFile(filepath) // return type of readFile -- workbook

const sheet = excel.Sheets[sheetname]

const data = XLSX.utils.sheet_to_json(sheet) // utils - pw function help to convert

return data



// open test file 

import {reader} from "../"

const dataset: any[] = reader('filepath','sheetname') // JS no return type type needed


let index;

dataset.foreach((data, index)=>{

test('Test01: ${index}', async({page})=>{
await openbrowser(data.url)
await username(data.UN)
await PW(data.PW)

})}

*/
