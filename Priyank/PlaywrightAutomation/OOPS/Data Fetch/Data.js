/*
// Data Fetching

// object

// create a class file for ---

export let data = {
url:'www.google.com',
UN:'Priyank',
PW: 123456

}

// import above file in test

import {data} from "../"

test('Test01', async({page})=>{
await openbrowser(data.url)
await username(data.UN)
await PW(data.PW)

})


// JSON 

// DataSet.json

{
url:'www.google.com',
UN:'Priyank',
PW: 123456
}

// for Multiple data set

[{
url:'www.google.com',
UN:'Priyank',
PW: 123456
},
{
url:'www.google.com',
UN:'Priyank111',
PW: 12345688
},
{
url:'www.google.com',
UN:'Priyank1',
PW: 1234567
}

]

// import above data set in test --- and execute test describe

import dataset from "../"

test('Test01', async({page})=>{
await openbrowser(dataset[0].url)
await username(dataset[0].UN)
await PW(dataset[0].PW)

})

for(let i = 0; i< dataset.length; i++){
test('Test01: ${i}', async({page})=>{
await openbrowser(dataset[i].url)
await username(dataset[i].UN)
await PW(dataset[i].PW)

})}
   
// through foreach method
let index;
dataset.foreach((data, index))=>{
test('Test01: ${index}', async({page})=>{
await openbrowser(data.url)
await username(data.UN)
await PW(data.PW)
})}
*/
