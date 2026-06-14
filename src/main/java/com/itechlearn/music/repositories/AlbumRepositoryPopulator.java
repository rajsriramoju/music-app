package com.itechlearn.music.repositories;

import com.itechlearn.music.domain.Album;
import com.itechlearn.music.repositories.jpa.JpaAlbumRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Component;
import tools.jackson.databind.ObjectMapper;

import java.io.InputStream;
import java.util.Arrays;
import java.util.List;

/**
 * Seeds the album repository from {@code albums.json} on startup when the store is empty.
 */
@Component
public class AlbumRepositoryPopulator implements CommandLineRunner {

    private static final Logger logger = LoggerFactory.getLogger(AlbumRepositoryPopulator.class);

    private final JpaAlbumRepository albumRepository;
    private final ObjectMapper objectMapper;
    private final Resource sourceData = new ClassPathResource("albums.json");

    public AlbumRepositoryPopulator(JpaAlbumRepository albumRepository, ObjectMapper objectMapper) {
        this.albumRepository = albumRepository;
        this.objectMapper = objectMapper;
    }

    @Override
    public void run(String... args) throws Exception {
        if (albumRepository.count() > 0) {
            return;
        }

        try (InputStream in = sourceData.getInputStream()) {
            List<Album> albums = Arrays.asList(objectMapper.readValue(in, Album[].class));
            albumRepository.saveAll(albums);
            logger.info("Populated repository with {} albums", albums.size());
        }
    }
}
