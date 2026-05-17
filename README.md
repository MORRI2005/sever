**_ EXPLICACIÓN _**

Este es el codigo del servidor, aquí nos encargamos de recibir la información y procesarla para enviarla al cliente de node laser. Lo primero de todo inicializamos utilizando el comando npm run dev en la terminal del proyecto.
El proyecto se pondra en marcha y despertara el servidor, mientras el servidor esta encendido busca a ver si le ha llegado un paquete llamado userUpdate, dentro de este esta toda la información sobre el usuario, lo que hace con
esta información es guardarla y juntarla con la id del usuario, de esta forma el cliente node laser sabra de que usuario se trata. Después de empaquetar la id con los datos ya recibidos hace un broadcast para que el cliente de node
laser pueda recibir la info.

**_ INSTALACIÓN _**

Para poder instalar el proyecto primero de todo se tiene que utilizar el comando "npm i" para descargar todos los paquetes
