FROM nginx:alpine

# Copy website files
COPY index.html /usr/share/nginx/html/index.html
COPY images/ /usr/share/nginx/html/images/

# Expose port 80
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
