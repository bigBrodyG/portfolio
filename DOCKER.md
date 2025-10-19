# Docker Setup for Portfolio

This setup provides both production and development Docker environments for the portfolio application.

## 🚀 Quick Start

### Production Build (Optimized)

Build and run the production container:

```bash
docker-compose up --build
```

Or run in detached mode:

```bash
docker-compose up -d --build
```

Access the application at: **http://localhost:3000**

### Development Mode (Hot Reload)

Run the development container with hot reload:

```bash
docker-compose --profile dev up portfolio-dev --build
```

Access the development server at: **http://localhost:9002**

## 📦 Docker Commands

### Production

```bash
# Build the image
docker-compose build

# Start the container
docker-compose up

# Start in background
docker-compose up -d

# Stop the container
docker-compose down

# View logs
docker-compose logs -f portfolio

# Rebuild from scratch
docker-compose up --build --force-recreate
```

### Development

```bash
# Start dev container with hot reload
docker-compose --profile dev up portfolio-dev

# Build dev image
docker-compose --profile dev build portfolio-dev

# Stop dev container
docker-compose --profile dev down
```

### Useful Commands

```bash
# Remove all containers and volumes
docker-compose down -v

# View container status
docker-compose ps

# Execute commands inside container
docker-compose exec portfolio sh

# View real-time logs
docker-compose logs -f

# Prune unused images (cleanup)
docker image prune -a
```

## 🏗️ Architecture

### Production Build (`Dockerfile`)
- **Multi-stage build** for optimal image size
- Uses Next.js standalone output (~100MB vs ~1GB)
- Node 20 Alpine base (minimal footprint)
- Non-root user for security
- Health checks included

### Development Build (`Dockerfile.dev`)
- Hot module replacement (HMR)
- Volume mounting for live code changes
- Development dependencies included
- Port 9002 (matching your dev script)

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file for environment variables:

```env
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
# Add your environment variables here
```

Update `docker-compose.yml` to include env file:

```yaml
env_file:
  - .env.local
```

### Custom Ports

To change ports, edit `docker-compose.yml`:

```yaml
ports:
  - "8080:3000"  # Change 8080 to your preferred port
```

## 📊 Image Sizes

- **Production image**: ~150-200MB
- **Development image**: ~500-800MB

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Find process using port 3000
lsof -i :3000

# Or change port in docker-compose.yml
```

### Container Won't Start

```bash
# Check logs
docker-compose logs portfolio

# Rebuild completely
docker-compose down
docker-compose up --build --force-recreate
```

### Permission Issues

```bash
# Reset file permissions
chmod -R 755 .
```

### Clear Everything

```bash
# Nuclear option - remove everything
docker-compose down -v
docker system prune -a
docker volume prune
```

## 📝 Notes

- The production build uses Next.js 15's standalone output mode
- Static files are optimized and cached
- Image optimization works for both local and remote images
- Health checks ensure the container is running correctly
- Development mode includes volume mounting for instant updates

## 🔐 Security

- Runs as non-root user in production
- Minimal Alpine Linux base
- Only production dependencies in final image
- No sensitive files copied (via .dockerignore)

## 📚 Additional Resources

- [Next.js Docker Documentation](https://nextjs.org/docs/deployment#docker-image)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Multi-stage Builds](https://docs.docker.com/build/building/multi-stage/)

---

**Need help?** Check the logs with `docker-compose logs -f` or open an issue.
