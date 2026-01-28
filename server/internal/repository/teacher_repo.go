package repository

import (
	"context"

	"github.com/duongcao04/go-api/internal/domain"
	"github.com/duongcao04/go-api/prisma/db"
)

type TeacherRepo struct {
	client *db.PrismaClient
}

func NewTeacherRepo(client *db.PrismaClient) domain.TeacherRepository {
	return &TeacherRepo{client: client}
}

func (r *TeacherRepo) Create(ctx context.Context, t *domain.Teacher) error {
	created, err := r.client.Teacher.CreateOne(
		db.Teacher.Name.Set(t.Name),
		db.Teacher.Email.Set(t.Email),
	).Exec(ctx)

	if err != nil {
		return err
	}
	t.ID = created.ID
	return nil
}

func (r *TeacherRepo) GetAll(ctx context.Context) ([]domain.Teacher, error) {
	teachers, err := r.client.Teacher.FindMany().Exec(ctx)
	if err != nil {
		return nil, err
	}

	var result []domain.Teacher
	for _, t := range teachers {
		result = append(result, domain.Teacher{
			ID: t.ID, Name: t.Name, Email: t.Email,
		})
	}
	return result, nil
}

func (r *TeacherRepo) GetByID(ctx context.Context, id int) (*domain.Teacher, error) {
	t, err := r.client.Teacher.FindUnique(
		db.Teacher.ID.Equals(id),
	).Exec(ctx)

	if err != nil {
		return nil, err
	}
	return &domain.Teacher{ID: t.ID, Name: t.Name, Email: t.Email}, nil
}