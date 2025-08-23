function strip(x: string|number):string {
if (typeof x === 'number') {
    return x.toFixed(2);
}
return x.trim();
}

class MyResponse{
    header:'response header'
    result='response result'
}
class MyError{
    header='error header'
    message = 'error message'
}
function handle(res: MyResponse | MyError){
    if(res instanceof MyResponse){
        return {
            info: res.header + res.result,
        }
    }else{
        return {
            info: res.header + res.message,
        }
    }
}


type AlertType = 'success' | 'info' | 'error' | 'warning'

function setAlertType(type:AlertType){

}
setAlertType('success');
setAlertType('info');
setAlertType('error');
setAlertType('warning');