package repository

import (
	"context"

	"github.com/duongcao04/go-api/internal/domain"
	"github.com/duongcao04/go-api/prisma/db"
)

type CourseRepo struct {
	client *db.PrismaClient
}

func NewCourseRepo(client *db.PrismaClient) domain.CourseRepository {
	return &CourseRepo{client: client}
}

func (r *CourseRepo) Create(ctx context.Context, c *domain.Course) error {
	// We create the course AND link it to the Teacher by ID
	created, err := r.client.Course.CreateOne(
		db.Course.Title.Set(c.Title),
		db.Course.Teacher.Link(
			db.Teacher.ID.Equals(c.TeacherID),
		),
	).Exec(ctx)

	if err != nil {
		return err
	}
	c.ID = created.ID
	return nil
}

func (r *CourseRepo) GetAll(ctx context.Context) ([]domain.Course, error) {
	courses, err := r.client.Course.FindMany().Exec(ctx)
	if err != nil {
		return nil, err
	}

	var result []domain.Course
	for _, c := range courses {
		// Note: TeacherID might require fetching the relation if you didn't include it in the initial query,
		// but typically for simple listing, we just show the title.
		// If you need the TeacherID back, you usually need to use .With() in Prisma.
		result = append(result, domain.Course{
			ID: c.ID, Title: c.Title, TeacherID: c.TeacherID,
		})
	}
	return result, nil
}