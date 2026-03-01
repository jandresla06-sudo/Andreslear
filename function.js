const inputs = document.querySelectorAll("input, textarea");

inputs.forEach(input => {
    input.addEventListener("input", actualizarPreview);
});

// ACTUALIZAR PREVIEW
function actualizarPreview(){

    prevNombre.innerText = nombre.value || "Tu Nombre";
    prevProfesion.innerText = profesion.value;
    prevCorreo.innerText = correo.value;
    prevTelefono.innerText = telefono.value;
    prevPerfil.innerText = perfil.value;
    prevEducacion.innerText = educacion.value;
    prevExperiencia.innerText = experiencia.value;
    prevRefPersonal.innerText = refPersonal.value;
    prevRefLaboral.innerText = refLaboral.value;

    let lista = document.getElementById("prevHabilidades");
    lista.innerHTML = "";

    habilidades.value.split(",").forEach(h => {
        if(h.trim()){
            let li = document.createElement("li");
            li.textContent = h.trim();
            lista.appendChild(li);
        }
    });
}

// SELECTOR COLOR CORPORATIVO
document.getElementById("colorPicker").addEventListener("input", function(){
    const color = this.value;
    document.getElementById("sidebar").style.background = color;

    document.querySelectorAll(".right h2").forEach(h => {
        h.style.borderBottom = "2px solid " + color;
    });

    document.querySelector("button").style.background = color;
});

// GENERAR PDF EXACTO
function generarPDF(){
    const { jsPDF } = window.jspdf;

    html2canvas(document.getElementById("cvPreview"), { scale: 2 })
    .then(canvas => {

        const imgData = canvas.toDataURL("image/png");

        const pdf = new jsPDF("p", "mm", "a4");
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
        pdf.save("CV_Corporativo.pdf");
    });
}