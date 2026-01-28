package service

import (
	"context"
	"errors"

	"github.com/duongcao04/go-api/internal/domain"
)

type StudentService struct {
	repo domain.StudentRepository
}

func NewStudentService(repo domain.StudentRepository) *StudentService {
	return &StudentService{repo: repo}
}

func (s *StudentService) Create(ctx context.Context, req *domain.Student) error {
	if req.Email == "" {
		return errors.New("email is required")
	}
	return s.repo.Create(ctx, req)
}

func (s *StudentService) GetAll(ctx context.Context) ([]domain.Student, error) {
	return s.repo.GetAll(ctx)
}

func (s *StudentService) GetByID(ctx context.Context, id int) (*domain.Student, error) {
	return s.repo.GetByID(ctx, id)
}

func (s *StudentService) Update(ctx context.Context, id int, req *domain.Student) error {
	return s.repo.Update(ctx, id, req)
}

func (s *StudentService) Delete(ctx context.Context, id int) error {
	return s.repo.Delete(ctx, id)
}