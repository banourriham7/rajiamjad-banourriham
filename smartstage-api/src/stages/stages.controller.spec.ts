import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { StagesController } from './stages.controller';
import { StagesService } from './stages.service';

const stage = {
  id: 1,
  titre: 'Stage React',
  entreprise: 'WebTech',
  ville: 'Casablanca',
  domaine: 'Développement Web',
  duree: '3 mois',
  description: 'Frontend React',
};

describe('StagesController', () => {
  let controller: StagesController;
  const service = { findAll: jest.fn(), findOne: jest.fn() };

  beforeEach(async () => {
    jest.resetAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [StagesController],
      providers: [{ provide: StagesService, useValue: service }],
    }).compile();
    controller = module.get<StagesController>(StagesController);
  });

  it('retourne les offres du service', async () => {
    service.findAll.mockResolvedValue([stage]);
    await expect(controller.findAll()).resolves.toEqual([stage]);
  });

  it('retourne les détails de l identifiant demandé', async () => {
    service.findOne.mockResolvedValue(stage);
    await expect(controller.findOne(1)).resolves.toEqual(stage);
    expect(service.findOne).toHaveBeenCalledWith(1);
  });

  it('renvoie une erreur 404 pour une offre absente', async () => {
    service.findOne.mockResolvedValue(null);
    await expect(controller.findOne(99)).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });
});
