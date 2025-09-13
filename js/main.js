
function validate(){
    var user = document.getElementById("user").value;
    var email = document.getElementById("email").value;
    var pass = document.getElementById("pass").value;
    var confirm = document.getElementById("confirm").value;
    var result = document.getElementById("result");

    result.setAttribute("class" , " alert alert-danger text-center p-1")

    if(user=="" && email==""  && pass==""  && confirm==""){
        result.innerHTML="Enter Data In Form";
        return false;

    } else if(user.length <5 || user.length >15){
    result.innerHTML = "Enter Insert 5-15 character in username";
    return false;
    }

    else if(email.indexOf("@") < 3 || email.indexOf(".com") == -1){
    result.innerHTML ="Enter Valid Email";
    return false;
    }
    else if (pass.length<8){
    result.innerHTML ="Enter Insert Atleast 8 character in password";
    return false;
    }
    else if(pass!=confirm){
    result.innerHTML ="Passwords do not match";
    return false;
    }   
    else{
    return true;
    }

}
