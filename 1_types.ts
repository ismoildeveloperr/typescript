// const str: string = 'Hello World!';
// console.log(str);
const isFechting: boolean = false;
const isLoading: boolean = true;

const int: number = 25;
const float: number = 5.5;
const num: number = 10e2;

const message: string = "Hello World!";

const numberArray: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
const numberArray2: Array<number> = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];

const words: string[] = ['Hello World!', 'Typescript'];

const contact: [string, number, number] = ['vladilen', 123548462, 2525];
console.log(contact);

let variable: any = 42

variable = 'new string'
variable = []

function sayMyName(name: string): void {
    console.log(name)
}

sayMyName('Hello World!')

function throwError(message: string): never {
    throw new Error(message);
}

function infinite(): never{
    while(true){
    }
}
type Login = string
const login: Login = 'admin'

type ID = string | number;
const id1:ID = 1234;
const id2:ID = '1234';

type SomeType = string | null | undefined;
