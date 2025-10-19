#!/bin/bash

# Portfolio Docker Helper Script

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}🐳 Portfolio Docker Helper${NC}"
echo ""

# Check if docker is installed
if ! command -v docker &> /dev/null; then
    echo -e "${RED}Error: Docker is not installed${NC}"
    exit 1
fi

# Check if docker-compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo -e "${RED}Error: Docker Compose is not installed${NC}"
    exit 1
fi

# Function to show menu
show_menu() {
    echo "Choose an option:"
    echo "1) Build and run production container"
    echo "2) Build and run development container (hot reload)"
    echo "3) Stop all containers"
    echo "4) View logs"
    echo "5) Clean up (remove containers and volumes)"
    echo "6) Rebuild from scratch"
    echo "7) Exit"
    echo ""
}

# Main loop
while true; do
    show_menu
    read -p "Enter your choice [1-7]: " choice
    
    case $choice in
        1)
            echo -e "${GREEN}Building and starting production container...${NC}"
            docker-compose up --build -d
            echo -e "${GREEN}✓ Container started! Access at http://localhost:3000${NC}"
            ;;
        2)
            echo -e "${GREEN}Building and starting development container...${NC}"
            docker-compose --profile dev up portfolio-dev --build
            ;;
        3)
            echo -e "${YELLOW}Stopping containers...${NC}"
            docker-compose down
            docker-compose --profile dev down
            echo -e "${GREEN}✓ Containers stopped${NC}"
            ;;
        4)
            echo -e "${GREEN}Showing logs (Ctrl+C to exit)...${NC}"
            docker-compose logs -f
            ;;
        5)
            echo -e "${YELLOW}Cleaning up containers and volumes...${NC}"
            docker-compose down -v
            docker-compose --profile dev down -v
            echo -e "${GREEN}✓ Cleanup complete${NC}"
            ;;
        6)
            echo -e "${YELLOW}Rebuilding from scratch...${NC}"
            docker-compose down -v
            docker-compose up --build --force-recreate -d
            echo -e "${GREEN}✓ Rebuild complete! Access at http://localhost:3000${NC}"
            ;;
        7)
            echo -e "${GREEN}Goodbye!${NC}"
            exit 0
            ;;
        *)
            echo -e "${RED}Invalid option. Please choose 1-7${NC}"
            ;;
    esac
    
    echo ""
    read -p "Press Enter to continue..."
    echo ""
done
