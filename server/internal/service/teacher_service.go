package service

import (
	"context"
	"errors"

	"github.com/duongcao04/go-api/internal/domain"
)

type TeacherService struct {
	repo domain.TeacherRepository
}

func NewTeacherService(repo domain.TeacherRepository) *TeacherService {
	return &TeacherService{repo: repo}
}

func (s *TeacherService) Create(ctx context.Context, t *domain.Teacher) error {
	if t.Email == "" {
		return errors.New("teacher email is required")
	}
	return s.repo.Create(ctx, t)
}

func (s *TeacherService) GetAll(ctx context.Context) ([]domain.Teacher, error) {
	return s.repo.GetAll(ctx)
}

func (s *TeacherService) GetByID(ctx context.Context, id int) (*domain.Teacher, error) {
	return s.repo.GetByID(ctx, id)
}