<div align="center">
    <img src="./src/public/assets/icons/charger.svg" width="20">
</div>

<div align="center">
    <h1>Charger</h1>
</div>

## Introduction
Este Proyecto es una Pequeña landing page la cual se renderiza en Elctron y esta conectada a MongoDB,  desarrollada en html , css  y js vanilla.

Consiste en un formulario moderno el cual guardara los datos insertados en la base de datos y te permitira acceder a la aplicacion,

## Instalacion 

> Primero es necesario docker

Para levantar la base de datos primero copiamos el archivo .env y luego levantamos el contenedor

```
cp .env.example .env 
docker compose up -d
```

> Para instalar la app necesitamos tener node instalado.

#### Instalción de dependecias
```
npm install
```

### Funcionamiento

***Compando para inciar la app***
```
npm run app
```

#### ¿Como funciona?

La app mostrara al iniciar un fomulario con tres campos los cuales son **Nombre**, **Email** y **Contribución**, al rellenar el formulario nos redirigira a una vista de agradecimiento la en la cual podremos ver las contribuciones que se aportaron anterior mentente. La app tiene una estetica y un funcionamiento similiar al de un foro.


### Apartado Tecnico

Esta app consta de una infraestructura monolitica modular es decir , es un na misma app en monolito, pero con una estructuara encapsulada en modulos independientes.
Con esto tenemos una estructura robusta y escalable.