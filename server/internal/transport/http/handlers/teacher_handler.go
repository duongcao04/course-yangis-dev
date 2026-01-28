package handlers

import (
	"encoding/json"
	"net/http"
	"strconv"

	"github.com/duongcao04/go-api/internal/domain"
	"github.com/duongcao04/go-api/internal/service"
)

type TeacherHandler struct {
	svc *service.TeacherService
}

func NewTeacherHandler(svc *service.TeacherService) *TeacherHandler {
	return &TeacherHandler{svc: svc}
}

func (h *TeacherHandler) Create(w http.ResponseWriter, r *http.Request) {
	var t domain.Teacher
	if err := json.NewDecoder(r.Body).Decode(&t); err != nil {
		http.Error(w, "Invalid Body", http.StatusBadRequest)
		return
	}

	if err := h.svc.Create(r.Context(), &t); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(t)
}

func (h *TeacherHandler) GetAll(w http.ResponseWriter, r *http.Request) {
	teachers, err := h.svc.GetAll(r.Context())
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	json.NewEncoder(w).Encode(teachers)
}

func (h *TeacherHandler) GetByID(w http.ResponseWriter, r *http.Request) {
	id, _ := strconv.Atoi(r.PathValue("id"))
	t, err := h.svc.GetByID(r.Context(), id)
	if err != nil {
		http.Error(w, "Teacher not found", http.StatusNotFound)
		return
	}
	json.NewEncoder(w).Encode(t)
}