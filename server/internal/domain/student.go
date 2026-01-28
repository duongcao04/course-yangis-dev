package domain

import "context"

type Student struct {
	ID    int    `json:"id"`
	Email string `json:"email"`
	Name  string `json:"name"`
	Age   int    `json:"age"`
}

// StudentRepository defines the CRUD contract
type StudentRepository interface {
	Create(ctx context.Context, s *Student) error
	GetAll(ctx context.Context) ([]Student, error)
	GetByID(ctx context.Context, id int) (*Student, error)
	Update(ctx context.Context, id int, s *Student) error
	Delete(ctx context.Context, id int) error
}