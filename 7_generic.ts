const arrayOfNumbers: Array<number> = [1,2,3,4,5]
const arrayOfStrings: Array<number> = ['Hello', 'User2']
function reverse<T>(array: T[]): T[] {
    return array.reverse();
}

reverse(arrayOfNumbers)
reverse(arrayOfStrings)