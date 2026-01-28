package handlers

import (
	"net/http"

	"github.com/duongcao04/go-api/internal/service"
)

type Dependencies struct {
	StudentSvc *service.StudentService
	TeacherSvc *service.TeacherService
	CourseSvc  *service.CourseService
}

func RegisterRoutes(mux *http.ServeMux, deps Dependencies) {
	// Init Handlers
	studentH := NewStudentHandler(deps.StudentSvc)
	teacherH := NewTeacherHandler(deps.TeacherSvc)
	courseH  := NewCourseHandler(deps.CourseSvc)

	// Student Routes
	mux.HandleFunc("POST /students", studentH.Create)
	mux.HandleFunc("GET /students", studentH.GetAll)
	mux.HandleFunc("GET /students/{id}", studentH.GetByID)
	
	// Teacher Routes
	mux.HandleFunc("POST /teachers", teacherH.Create)
	mux.HandleFunc("GET /teachers", teacherH.GetAll)
	mux.HandleFunc("GET /teachers/{id}", teacherH.GetByID)

	// Course Routes
	mux.HandleFunc("POST /courses", courseH.Create)
	mux.HandleFunc("GET /courses", courseH.GetAll)
}