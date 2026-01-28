package main

import (
	"fmt"
	"log"
	"net/http"

	"github.com/duongcao04/go-api/internal/config"
	"github.com/duongcao04/go-api/internal/repository"
	"github.com/duongcao04/go-api/internal/service"
	"github.com/duongcao04/go-api/internal/transport/http/handlers"
	"github.com/duongcao04/go-api/prisma/db"
)

func main() {
	// Load Configuration
	cfg := config.LoadConfig()

	// 1. Connect DB
	client := db.NewClient()
	if err := client.Prisma.Connect(); err != nil {
		log.Fatal(err)
	}
	defer client.Prisma.Disconnect()

	// 2. Init Repositories
	studentRepo := repository.NewStudentRepo(client)
	teacherRepo := repository.NewTeacherRepo(client)
	courseRepo  := repository.NewCourseRepo(client)

	// 3. Init Services
	studentSvc := service.NewStudentService(studentRepo)
	teacherSvc := service.NewTeacherService(teacherRepo)
	courseSvc  := service.NewCourseService(courseRepo)

	// 4. Register Routes
	mux := http.NewServeMux()
	
	deps := handlers.Dependencies{
		StudentSvc: studentSvc,
		TeacherSvc: teacherSvc,
		CourseSvc:  courseSvc,
	}
	handlers.RegisterRoutes(mux, deps)

	// 5. Start Server using the Config Port
	addr := fmt.Sprintf(":%s", cfg.Port)
	log.Printf("Server running on port %s", cfg.Port)
	if err := http.ListenAndServe(addr, mux); err != nil {
		log.Fatal(err)
	}
}