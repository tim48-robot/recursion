function fibs(n){
    let fibonacci = [0,1];

    if (n<=0){
        return 0;
    }
    else if (n=1){
        return [0];
    }

    else if (n=2){
        return fibonacci;
    }

    for (let i=3; i<=n.length; i++){
        fibonacci[n.length-1] = fibonacci[i-2] + fibonacci[i-3];
    }
    return fibonacci;
}


// below is fibonacci recursively
function fibsRec(n){
    let total = [];    
    for (let i=1; i<=n; i++){
        total.push(fibCount(i));
    }
    return total;
}


function fibCount(n){
    if (n<=2){
        return n-1;
    } else {
        return fibCount(n-1) + fibCount(n-2);
    }
}

function mergeSort(n){
    if (n.length === 1){
        return n;
    }
    
    if (n.length === 0 ){
        return []
    }
    
    let array1 = [];
    let array2 = [];
    
    let middle = Math.floor(n.length / 2);

    for (let i=0; i<middle; i++){
        array1.push(n[i]);
    }
    for (let i=middle; i<n.length; i++){
        array2.push(n[i]);
    }
    
    if (array1.length === 1 && array2.length === 1){
        merge(array1, array2);
    }

    let left = mergeSort(array1);
    let right = mergeSort(array2);
    let result = merge(left, right);
    return result;
}

function merge(left, right){
    let arr = [];

    for (let i=0, j=0; i<left.length && j<right.length;){
        if (left[i] > right[j]){
            arr.push(right[j]);
            j++;
        } else {
            arr.push(left[i]);
            i++;
        }
        
        if (i === left.length){
            for (j; j<right.length; j++){
                arr.push(right[j]);
            }
        }
        else if (j === right.length){
            for (i; i<left.length; i++){
                arr.push(left[i]);
            }
        }
    }
    return arr;
}