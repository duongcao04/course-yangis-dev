package repository

import (
	"context"

	"github.com/duongcao04/go-api/internal/domain"
	"github.com/duongcao04/go-api/prisma/db"
)

type StudentRepo struct {
	client *db.PrismaClient
}

func NewStudentRepo(client *db.PrismaClient) domain.StudentRepository {
	return &StudentRepo{client: client}
}

func (r *StudentRepo) Create(ctx context.Context, s *domain.Student) error {
    // REORDERED: Name first, then Email, then Age
    created, err := r.client.Student.CreateOne(
        db.Student.Name.Set(s.Name),
        db.Student.Email.Set(s.Email),
        db.Student.Age.Set(s.Age),
    ).Exec(ctx)

    if err != nil {
        return err
    }
    s.ID = created.ID
    return nil
}

func (r *StudentRepo) GetAll(ctx context.Context) ([]domain.Student, error) {
	students, err := r.client.Student.FindMany().Exec(ctx)
	if err != nil {
		return nil, err
	}

	// FIX 1: Initialize as an empty slice explicitly.
	// If no students exist, this returns "[]" in JSON instead of "null".
	result := []domain.Student{}

	// Optional Optimization: Pre-allocate capacity to avoid memory re-allocation
	// result := make([]domain.Student, 0, len(students))

	for _, s := range students {
		result = append(result, domain.Student{
			ID:    s.ID,
			Email: s.Email,
			Name:  s.Name,
			Age:   s.Age,
		})
	}
	return result, nil
}

func (r *StudentRepo) GetByID(ctx context.Context, id int) (*domain.Student, error) {
	s, err := r.client.Student.FindUnique(
		db.Student.ID.Equals(id),
	).Exec(ctx)

	if err != nil {
		// Note: If you want to handle 404 specifically, check if err == db.ErrNotFound here
		return nil, err
	}

	return &domain.Student{
		ID:    s.ID,
		Email: s.Email,
		Name:  s.Name,
		Age:   s.Age,
	}, nil
}

func (r *StudentRepo) Update(ctx context.Context, id int, s *domain.Student) error {
	_, err := r.client.Student.FindUnique(
		db.Student.ID.Equals(id),
	).Update(
		db.Student.Name.Set(s.Name),
		db.Student.Age.Set(s.Age),
		db.Student.Email.Set(s.Email),
	).Exec(ctx)

	return err
}

func (r *StudentRepo) Delete(ctx context.Context, id int) error {
	_, err := r.client.Student.FindUnique(
		db.Student.ID.Equals(id),
	).Delete().Exec(ctx)

	return err
}