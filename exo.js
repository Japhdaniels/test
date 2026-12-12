// cest un commentaire sur une ligne
/* et la 
c'ect un ll
*/
const array = [4, 5, -5, -4, 6, 0.52];

const slist = (arr) => {
    const hlist = arr.filter(mun => Number.isInteger(mun) && mun >= 0 ).map(x => x*x);
    return hlist;
}

console.log(slist(array));