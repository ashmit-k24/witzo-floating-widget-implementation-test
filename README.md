# Running the Application Using Docker

This guide provides step-by-step instructions to build and run the application on a server using Docker.

## Prerequisites

Before proceeding, ensure you have the following:

1. **Docker Installed**: Install [Docker](https://docs.docker.com/get-docker/) on your server.
2. **Access to Docker Hub**: Ensure you have access to the required Docker Hub repository (if applicable).
3. **Clone the Repository**: Run the following commands to clone the repository and navigate to the backend directory:
   ```bash
   git clone <repository-url>
   cd witzo/Backend
   ```
<<<<<<< development
=======


>>>>>>> main
## Steps to Run the Application


### 1. Build the Docker Image

Ensure the `Dockerfile` is present in the root of the `Backend` directory, then build the Docker image:

```bash
docker build -t witzo .
```


### 2. Create the `.env` File

1. Copy the `.env.example` file to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Update the `.env` file with the appropriate environment variables for your server.

### 3. Run the Docker Container


Start the container using the built image:

```bash
docker run -d --name witzo -p 3001:3001 --env-file .env witzo
```

#### Explanation of Flags:

- `-d`: Runs the container in detached mode.
- `--name witzo`: Assigns a name to the container.
- `-p 3001:3001`: Maps port 3001 of the container to port 3001 on the host.
- `--env-file .env`: Loads environment variables from the `.env` file.

### 4. Verify the Application

Check if the container is running:

```bash
docker ps
```

Access the application in your browser or API client at:

```
http://<server-ip>:3001
```

### 5. Logs and Debugging

To view the container logs:

```bash
docker logs witzo
```

To access the container shell:

```bash
docker exec -it witzo /bin/sh
```

### 6. Stopping the Application

To stop the container:

```bash
docker stop witzo
```

To remove the container (optional):

```bash
docker rm witzo
```

### 7. Updating the Application

1. Pull the latest changes from the repository:
   ```bash
   git pull origin main
   ```
2. Rebuild the Docker image:
   ```bash
   docker build -t witzo .
   ```
3. Restart the container:
   ```bash
   docker stop witzo
   docker rm witzo
   docker run -d --name witzo -p 3001:3001 --env-file .env witzo
   ```

## Notes

- Ensure the `.env` file contains valid credentials and configurations.
- If using a custom Docker registry, log in before pulling or pushing images:
  ```bash
  docker login <registry-url>
  ```
- For production, consider using a reverse proxy like **NGINX** to handle **SSL** and routing.

By following these steps, you can successfully build, run, and manage your application using Docker.
