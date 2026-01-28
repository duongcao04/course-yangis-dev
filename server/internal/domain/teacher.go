package domain

import "context"

type Teacher struct {
	ID    int    `json:"id"`
	Name  string `json:"name"`
	Email string `json:"email"`
}

type TeacherRepository interface {
	Create(ctx context.Context, t *Teacher) error
	GetAll(ctx context.Context) ([]Teacher, error)
	GetByID(ctx context.Context, id int) (*Teacher, error)
}