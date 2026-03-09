<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&height=200&section=header&text=📅%20Cibertec%20Horarios&fontSize=60&animation=twinkling&fontAlignY=35&desc=Generador%20de%20Horarios%20Definitivo&descAlignY=55&descAlign=50" alt="Header" />

  <h1 align="center">
    Genera tu Horario en Cibertec 🎓✨
  </h1>

  <p align="center">
    <strong>Organiza tu tiempo de manera rápida, profesional y altamente eficiente.</strong><br>
    <em>El Sistema Organizador de Horarios para estudiantes de Cibertec, desarrollado con estándares Senior.</em>
  </p>

  <p align="center">
    <a href="#-características-principales"><img src="https://img.shields.io/badge/Características-4a4a4a?style=for-the-badge&logo=codeforces&logoColor=white" alt="Características"></a>
    <a href="#-tecnologías-implementadas"><img src="https://img.shields.io/badge/Tecnologías-0078D4?style=for-the-badge&logo=teespring&logoColor=white" alt="Tecnologías"></a>
    <a href="#-uso-e-instalación"><img src="https://img.shields.io/badge/Instalación-4caf50?style=for-the-badge&logo=instructure&logoColor=white" alt="Instalación"></a>
  </p>

  <p align="center">
    <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
    <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
    <img src="https://img.shields.io/badge/JavaScript_Vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
    <img src="https://img.shields.io/badge/jsPDF-FF0000?style=for-the-badge&logo=adobeacrobatreader&logoColor=white" />
  </p>
  
  <br>
  
  <img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/rainbow.png" width="80%">
</div>

<br>

## 🌟 Visión General

**CibertecGeneradorDeHorarios** es una aplicación web interactiva y moderna, construida con los más altos estándares de UI/UX, para que los estudiantes de Cibertec puedan planificar, visualizar y gestionar sus horarios académicos sin fricción. A través de un diseño *premium* y de alta usabilidad, permite la administración de clases en diferentes módulos y la exportación de resultados con calidad profesional.

*Una herramienta indispensable desarrollada para escalar la administración del tiempo libre y académico.*

---

## 🚀 Características Principales

<details open>
<summary><b>🛠️ Ver Desglose Técnico en Detalle</b> <kbd>Clic para expandir</kbd></summary>
<br>

- **🛡️ Sistema de Acceso Robusto**: Interfaces elegantes y escalables diseñadas para el inicio de sesión y registro de usuarios, resguardando la privacidad y validando credenciales de forma reactiva.
- **📅 Arquitectura Modular de Gestión**: Divide y organiza tus ciclos académicos ("Primer Módulo" y "Segundo Módulo") bajo un UI *glassmorphism* moderno y estilizado.
- **⚠️ Algoritmo de Detección de Colisiones**: Lógica en tiempo real que previene el solapamiento o choque de dos cursos en el mismo día y hora, blindando el horario de imposibilidades prácticas.
- **💾 Persistencia Inteligente**: Motor de auto-guardado usando la API de *Local Storage* de HTML5. Retoma y edita tu horario cuando quieras, sin pérdida de datos.
- **🔍 Búsqueda Dinámica**: Filtro reactivo para localizar rápidamente los cursos y días integrados en las tablas.
- **✏️ CRUD Completo en DOM**: Añade, modifica, valida y elimina clases en décimas de segundo manipulando fluidamente los nodos del DOM.
- **📄 Motor de Generación PDF**: Exportación avanzada tabular del horario (usando *jsPDF* & *AutoTable*), permitiendo al usuario descargar su cronograma por módulo o el archivo completo consolidado en un solo clic.

</details>

---

## 💻 Tecnologías Implementadas

El proyecto está orquestado a través de una arquitectura limpia en su *frontend*, utilizando una pila tecnológica optimizada (Vanilla Web Stack) que garantiza un rendimiento excepcional y máxima ligereza (Zero-Dependencies):

| Stack Visual & Core | Descripción de Implementación en Arquitectura |
| :----------------- | :-------------------------------------------|
| <kbd>![HTML5](https://img.shields.io/badge/-HTML5-E34F26?style=flat&logo=html5&logoColor=white)</kbd> | **HTML5 Semántico**: Diseño del DOM centrado en accesibilidad, escalabilidad y buenas prácticas SEO, garantizando estructuras sólidas. |
| <kbd>![CSS3](https://img.shields.io/badge/-CSS3-1572B6?style=flat&logo=css3&logoColor=white)</kbd> | **CSS3 Moderno**: Diseño modular altamente *responsive* (*Mobile-First*), animaciones fluidas de UI, *Hover Effects*, Transiciones y tipografía premium importada. |
| <kbd>![JavaScript](https://img.shields.io/badge/-JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)</kbd> | **JavaScript (ES6+)**: Lógica de negocio algorítmica y control de estados en Vanilla JS. Manipulación asincrónica, arrays multidimensionales y DOM Reactivo sin frameworks. |
| <kbd>![jsPDF](https://img.shields.io/badge/-jsPDF-FF0000?style=flat&logo=adobeacrobatreader&logoColor=white)</kbd> | **jsPDF & AutoTable**: Integración de APIS para renderizado documental on-the-fly de alta resolución. |
| <kbd>![FontAwesome](https://img.shields.io/badge/-FontAwesome-339AF0?style=flat&logo=fontawesome&logoColor=white)</kbd> | **FontAwesome UI**: Conjunto iconográfico vectorizado para realzar el aspecto profesional y guiar la experiencia del usuario de manera inmersiva. |

<br>

<div align="center">
  <img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/aqua.png" width="80%">
</div>

---

## ⚙️ Uso e Instalación

Implementar y probar la aplicación es sumamente ágil al estar construida sobre el ecosistema Vanilla puro de la web.

1. **Clona el ecosistema en tu entorno local**:
   ```bash
   git clone https://github.com/hectorpalaciosromero/CibertecGeneradorDeHorarios.git
   ```

2. **Accede a la raíz de la estructura**:
   ```bash
   cd CibertecGeneradorDeHorarios
   ```

3. **Ejecución y Preview**:
   * Simplemente abre el archivo principal `index.html` en el navegador líder de tu preferencia (Chrome V8+, Firefox Quantum, Edge).
   * *Para una simulación completa de despliegue a nivel desarrollo, es recomendable inicializar un servidor en caliente usando la extensión **Live Server** (dentro de VSCode).*

---

## 📂 Arquitectura de Directorios

La estructura fue modelada pensando en patrones de separación de conceptos (SoC) y escalado sostenible de código:

```text
📦 CibertecGeneradorDeHorarios-main
 ┣ 📂 css
 ┃ ┣ 📜 iniciar-sesion.css    # Hojas de estilo dedicadas para Auth y UI de Acceso
 ┃ ┣ 📜 registro-usuario.css  # Reglas CSS de Validación y Onboarding
 ┃ ┗ 📜 styles.css            # Archivo maestro del Core del Generador
 ┣ 📂 img
 ┃ ┗ 🖼️ logo_cibertec.png     # Vectores y Assets Gráficos
 ┣ 📂 js
 ┃ ┣ 📜 iniciar-sesion.js     # Controladores de Eventos (Event Listeners) de Auth
 ┃ ┣ 📜 registro-usuario.js   # Validadores Reactivos (Match Password / Format)
 ┃ ┗ 📜 script.js             # 🧠 Brain Engine: Control total de Tablas, Colisiones y PDF
 ┣ 📜 index.html              # Entry Point Principal
 ┣ 📜 iniciar-sesion.html     # Componente View: Sign In
 ┗ 📜 registro-usuario.html   # Componente View: Sign Up
```

---

## 👨‍💻 Acerca del Autor y Contacto Institucional

<div align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&pause=1000&color=2196F3&center=true&vCenter=true&width=435&lines=Hector+Palacios+Romero;Desarrollador+de+Software;Estudiante+en+Cibertec" alt="Typing SVG" />
</div>

<div align="center">

Ingeniería y Desarrollo Orquestado por **Hector Palacios Romero**  
*Desarrollo de Software Moderno, Innovación y Código Limpio.*

<br>

<a href="https://www.linkedin.com/in/hectorpalaciosromero/" target="_blank"><img src="https://img.shields.io/badge/LinkedIn-Experiencia_Profesional-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"></a>
<a href="https://github.com/hectorpalaciosromero" target="_blank"><img src="https://img.shields.io/badge/GitHub-Repositorios_y_Proyectos-100000?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"></a>
<a href="mailto:hectorpalacios@gmail.com" target="_blank"><img src="https://img.shields.io/badge/Correo-hectorpalacios%40gmail.com-D14836?style=for-the-badge&logo=gmail&logoColor=white" alt="Email"></a>

</div>

---

<br>

<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&height=100&section=footer&animation=fadeIn" width="100%" alt="Footer">
  <br>
  <b>© 2024 Hector Palacios Romero. Todos los Derechos Reservados.</b><br>
  <i>Publicado y Desplegado con Excelencia Técnica.</i>
</div>
