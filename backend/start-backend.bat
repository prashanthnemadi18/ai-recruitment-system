@echo off
set JAVA_HOME=D:\
set PATH=D:\bin;%PATH%
echo JAVA_HOME set to: %JAVA_HOME%
echo Starting Spring Boot Backend...
echo This may take a few minutes on first run...
mvn spring-boot:run
