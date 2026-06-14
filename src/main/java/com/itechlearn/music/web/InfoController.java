package com.itechlearn.music.web;

import com.itechlearn.music.domain.ApplicationInfo;
import org.springframework.core.env.Environment;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class InfoController {

    private final Environment springEnvironment;

    public InfoController(Environment springEnvironment) {
        this.springEnvironment = springEnvironment;
    }

    @GetMapping(value = "/appinfo")
    public ApplicationInfo info() {
        return new ApplicationInfo(springEnvironment.getActiveProfiles(), new String[]{});
    }
}
