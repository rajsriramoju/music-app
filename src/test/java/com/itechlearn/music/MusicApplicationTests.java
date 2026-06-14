package com.itechlearn.music;

import com.itechlearn.music.repositories.jpa.JpaAlbumRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
class MusicApplicationTests {

    @Autowired
    private JpaAlbumRepository albumRepository;

    @Test
    void contextLoadsAndRepositoryIsSeeded() {
        assertThat(albumRepository.count()).isGreaterThan(0);
    }
}
