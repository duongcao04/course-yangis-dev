package service

import (
	"context"
	"errors"

	"github.com/duongcao04/go-api/internal/domain"
)

type CourseService struct {
	repo domain.CourseRepository
}

func NewCourseService(repo domain.CourseRepository) *CourseService {
	return &CourseService{repo: repo}
}

func (s *CourseService) Create(ctx context.Context, c *domain.Course) error {
	if c.Title == "" {
		return errors.New("course title is required")
	}
	if c.TeacherID == 0 {
		return errors.New("course must belong to a teacher")
	}
	return s.repo.Create(ctx, c)
}

func (s *CourseService) GetAll(ctx context.Context) ([]domain.Course, error) {
	return s.repo.GetAll(ctx)
}