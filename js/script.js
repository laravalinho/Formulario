// ECMACS 6+ (esto sería JavaScript moderno)

const form = document.getElementById('mainForm');
const errorElements = document.querySelectorAll('.error-message');

console.log(errorElements);

//o seguinte sería como poner "function nomefuncion(parametro1, parametro2)""
const showError = (elementID, message) => {
    const errorElement = document.getElementById(elementID);
    errorElement.textContent=message;
    errorElement.style.display='block';
}

const validateForm=()=>{
    let isValid=true;

    //Limpar mensaxes de error previos

    errorElements.forEach(el => el.style.display = 'none');

    //Validar nome completo

    const nameInput = document.getElementById('userName');
    if(nameInput.value.trim() === ''){
        showError('nameError', 'O nome é obligatorio');
        isValid = false;
    }

        // Validar NIF
    const nifInput = document.getElementById('userNif');
    const nifPattern = /^[0-9]{8}[A-Za-z]$/;
    if(!nifPattern.test(nifInput.value.trim())){
        showError('nifError', 'O NIF debe ser válido');
        isValid = false;
    }

    // Validar Email
    const emailInput = document.getElementById('userEmail');
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if(!emailPattern.test(emailInput.value.trim())){
        showError('emailError', 'Introduce un enderezo de correo electrónico válido');
        isValid=false;
    }

    // Validar tipo de conta(select)
    const selectType = document.getElementById('userType');
    if(selectType.value===''){
        showError('typeError', 'Selecciona un tipo de conta');
        isValid=false;
    } else{
        selectType.setCustomValidity('');
    }
    return isValid;

    };

    form.addEventListener('submit', (e)=>{
        e.preventDefault();
        if(validateForm()){
            alert('Formulario enviado con éxito!');
            form.reset();
        }
    })

    
    //TEÑO QUE MIRAR COMO SE FARÍA PARA QUE MOSTRE
    //AS MENSAXES DO HTML