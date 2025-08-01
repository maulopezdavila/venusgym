// Espera a que el contenido del DOM esté completamente cargado 
document.addEventListener('DOMContentLoaded', () => { 
    // Función para manejar la navegación entre secciones 
    function navigateToSection(sectionId) { 
        // Ocultar todas las secciones de la página 
        document.querySelectorAll('.section').forEach(section => { 
            section.classList.add('hidden'); // Agrega la clase 'hidden' a cada sección 
        }); 
        // Mostrar la sección seleccionada por el usuario 
        const selectedSection = document.getElementById(sectionId); // Obtiene la sección por su ID 
        if (selectedSection) { 
            selectedSection.classList.remove('hidden'); // Elimina la clase 'hidden' para mostrar la sección 
        } 
        // Actualizar el estado de los botones de navegación 
        document.querySelectorAll('.nav-button').forEach(button => { 
            button.classList.remove('active'); // Elimina la clase 'active' de todos los botones 
            if (button.dataset.section === sectionId) { 
                button.classList.add('active'); // Agrega la clase 'active' al botón correspondiente 
            } 
        }); 
        // Actualizar la URL del navegador con el hash de la sección seleccionada 
        window.location.hash = sectionId; // Cambia el hash en la URL para reflejar la sección activa 
    } 
    // Manejar clics en los botones de navegación 
    document.querySelectorAll('.nav-button').forEach(button => { 
        button.addEventListener('click', () => { 
            navigateToSection(button.dataset.section); // Llama a la función de navegación con el ID de la sección 
        }); 
    }); 
    // Función para manejar la navegación basada en el hash en la URL 
    function handleHashNavigation() { 
        const hash = window.location.hash.slice(1) || 'inicio'; // Obtiene el hash de la URL, o 'inicio' si no hay hash 
        navigateToSection(hash); // Llama a la función de navegación con el hash obtenido 
    } 
    // Escuchar cambios en el hash de la URL 
    window.addEventListener('hashchange', handleHashNavigation); // Llama a la función de navegación cuando el hash cambia 
    // Navegación inicial al cargar la página 
    handleHashNavigation(); // Llama a la función para navegar a la sección correspondiente al hash actual 
    // Manejar el envío del formulario de contacto 
    const contactForm = document.getElementById('contactForm'); // Obtiene el formulario de contacto por su ID 
    if (contactForm) { 
        contactForm.addEventListener('submit', (e) => { 
            e.preventDefault(); // Previene el comportamiento por defecto del formulario (recarga de página) 
            // Aquí puedes agregar la lógica para manejar el envío del formulario (por ejemplo, enviar datos a un servidor) 
            alert('Gracias por tu mensaje. Nos pondremos en contacto contigo pronto.'); // Mensaje de agradecimiento 
            contactForm.reset(); // Reinicia el formulario después de enviarlo 
        }); 
    } 
}); 