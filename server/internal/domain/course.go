package domain

import "context"

type Course struct {
	ID        int    `json:"id"`
	Title     string `json:"title"`
	TeacherID int    `json:"teacher_id"`
}

type CourseRepository interface {
	Create(ctx context.Context, c *Course) error
	GetAll(ctx context.Context) ([]Course, error)
}