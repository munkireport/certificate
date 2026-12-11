<?php

/** @var \Illuminate\Database\Eloquent\Factory $factory */
$factory->define(Certificate_model::class, function (Faker\Generator $faker) {
    $certs = [
        ['cn' => 'Apple Root CA', 'issuer' => 'Apple Root CA', 'location' => 'System'],
        ['cn' => 'Apple Worldwide Developer Relations Certification Authority', 'issuer' => 'Apple Root CA', 'location' => 'System'],
        ['cn' => 'DigiCert Global Root G2', 'issuer' => 'DigiCert Global Root G2', 'location' => 'System'],
        ['cn' => 'login.keychain-db', 'issuer' => 'Example IT CA', 'location' => 'login'],
        ['cn' => 'vpn.example.invalid', 'issuer' => 'Example IT CA', 'location' => 'System'],
    ];
    $c = $faker->randomElement($certs);

    return [
        'cert_exp_time' => $faker->dateTimeBetween('+30 days', '+3 years')->format('U'),
        'cert_path' => '/Library/Keychains/System.keychain',
        'cert_cn' => $c['cn'],
        'issuer' => $c['issuer'],
        'cert_location' => $c['location'],
    ];
});
